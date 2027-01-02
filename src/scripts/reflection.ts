// Le reflet d'une lampe à bandes dans une tôle peinte.
// Une bosse décale l'image de la lampe. Quand la profondeur tombe à zéro, les lignes sont droites.
export interface ReflectionState {
  depth: number;   // 0 tôle droite, 1 bosse franche
  x: number;       // centre de la bosse, en px CSS depuis le coin haut gauche
  y: number;
  radius: number;
  tipX: number;    // pointe de l'outil derrière la tôle
  tipY: number;
  tip: number;     // force de la pointe, 0 à 1
  height: number;  // hauteur visible de la tôle
  grain: number;   // où commence le grain de la peinture
}

const VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';

const FRAG = `
precision highp float;
uniform vec2 uSize;
uniform float uScale, uPitch, uOrigin, uDepth, uRadius, uTip, uHeight, uGrain;
uniform vec2 uDent, uTipPos;

float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){
  vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
}
// Déplacement horizontal du reflet pour un creux gaussien elliptique
float push(vec2 d, float s, float ratio, float a){
  float c=cos(a), n=sin(a);
  vec2 q=vec2(c*d.x+n*d.y, (-n*d.x+c*d.y)/ratio);
  float e=exp(-dot(q,q)/(2.*s*s));
  vec2 g=vec2(q.x, q.y/ratio)*e;
  return c*g.x-n*g.y;
}

void main(){
  vec2 p=vec2(gl_FragCoord.x, uSize.y*uScale-gl_FragCoord.y)/uScale;
  vec2 d=p-uDent;
  float r=uRadius;

  float shift=0.;
  shift-=uDepth*2.9*push(d, r*.52, 1.45, -.38);
  shift+=uDepth*.55*push(d, r*1.25, 1.3, -.38);
  shift-=uDepth*1.5*push(d-vec2(r*.12,-r*.2), r*.17, 1.8, -.9);
  shift-=uTip*1.15*push(p-uTipPos, 15., 1., 0.);
  // La tôle n'est jamais parfaitement plane, et la peinture a son grain
  vec2 g=p+vec2(0.,uGrain);
  shift+=(noise(vec2(g.x*.004,g.y*.007))-.5)*10.*uDepth;
  shift+=(noise(g*.045)-.5)*1.1;

  float u=(p.x+shift-uOrigin)/uPitch;
  float l=.5+.5*cos(6.28318*u);
  float core=smoothstep(.86,.995,l);
  float halo=smoothstep(.0,1.,l); halo*=halo;

  float v=clamp(p.y/uHeight,0.,1.);
  float fade=mix(1.,.42,smoothstep(.35,1.1,v));

  vec3 deep=vec3(.008,.055,.135), lit=vec3(.045,.225,.47);
  float body=.18+.42*noise(vec2(g.x*.0014,g.y*.002)+3.)+.18*(1.-v);
  vec3 col=mix(deep,lit,body);
  // La lampe elle-même, un panneau pâle dont les tubes sont plus clairs
  col=mix(col,vec3(.47,.57,.68),halo*.78*fade);
  col=mix(col,vec3(.985,.995,.985),core*mix(1.,.62,smoothstep(.4,1.1,v)));
  // Paillettes métalliques, seulement là où la lumière les touche
  col+=step(.992,hash(floor(g*1.7)))*.07*(halo+.1);
  gl_FragColor=vec4(col,1.);
}`;

export function createReflection(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl', { antialias: false, powerPreference: 'low-power' });
  if (!gl) return null;

  const shader = (type: number, source: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, source);
    gl.compileShader(s);
    return s;
  };
  const program = gl.createProgram()!;
  gl.attachShader(program, shader(gl.VERTEX_SHADER, VERT));
  gl.attachShader(program, shader(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const p = gl.getAttribLocation(program, 'p');
  gl.enableVertexAttribArray(p);
  gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);

  const at = Object.fromEntries(
    ['uSize', 'uScale', 'uPitch', 'uOrigin', 'uDepth', 'uRadius', 'uTip', 'uHeight', 'uGrain', 'uDent', 'uTipPos'].map(
      (n) => [n, gl.getUniformLocation(program, n)],
    ),
  );

  let last = '';
  return {
    /** Les lignes sont douces, une définition de 1,25 suffit. `quality` la baisse encore sur un appareil lent. */
    resize(width: number, height: number, pitch: number, origin: number, quality = 1) {
      last = '';
      const scale = Math.min(window.devicePixelRatio || 1, 1.25) * quality;
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(at.uSize, width, height);
      gl.uniform1f(at.uScale, scale);
      gl.uniform1f(at.uPitch, pitch);
      gl.uniform1f(at.uOrigin, origin);
    },
    /** Une image identique à la précédente n'est pas redessinée, une tôle au repos ne coûte donc rien. */
    draw(s: ReflectionState) {
      // Une pointe qui n'appuie pas ne se voit pas. Sans ceci, sa promenade ferait redessiner la même image sans fin.
      if (s.tip < 0.005) s = { ...s, tip: 0, tipX: 0, tipY: 0 };
      const key = Object.values(s).map((v) => v.toFixed(2)).join();
      if (key === last) return;
      last = key;
      gl.uniform1f(at.uDepth, s.depth);
      gl.uniform1f(at.uRadius, s.radius);
      gl.uniform1f(at.uTip, s.tip);
      gl.uniform1f(at.uHeight, s.height);
      gl.uniform1f(at.uGrain, s.grain);
      gl.uniform2f(at.uDent, s.x, s.y);
      gl.uniform2f(at.uTipPos, s.tipX, s.tipY);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}
export type Reflection = NonNullable<ReturnType<typeof createReflection>>;
