// Les tôles des pages grêle et carrosserie, vivantes. Le canvas recouvre l'image fixe et part du même dessin,
// on ne voit donc rien changer. Ensuite la lampe bouge un peu, comme tenue à la main.
// Grêle : l'outil repousse les impacts là où on passe. Peinture fendue : on déplace la lampe, la ligne se brise toujours au même endroit.
import { calm } from './calm';
import { swap } from './swap';

export type PanelKind = 'grele' | 'fissure';

interface Spec { w: number; h: number; pitch: number; origin: number; seed: number; dents: number[][] }
const WIDE = 230.67, NARROW = 124.67; // écart entre deux bandes de la page, à 1440 et à 390 px

/** La même averse que sur l'image fixe. x, y, rayon, profondeur. */
function hail(w: number, h: number, cols: number, rows: number, r0: number, r1: number, seed: number) {
  let s = seed;
  const next = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const list: number[][] = [];
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    if (next() < 0.12) continue;
    list.push([(i + 0.5 + (next() - 0.5) * 0.7 + (j % 2 ? 0.25 : -0.25)) * (w / cols), (j + 0.5 + (next() - 0.5) * 0.7) * (h / rows), r0 + next() * (r1 - r0), 0.55 + next() * 0.5]);
  }
  return list.slice(0, 40);
}
const specs: Record<PanelKind, { wide: Spec; narrow: Spec }> = {
  grele: {
    wide: { w: 1360, h: 440, pitch: WIDE / 3, origin: 103.3 - WIDE / 3, seed: 3.1, dents: hail(1360, 440, 10, 4, 42, 64, 77) },
    narrow: { w: 358, h: 300, pitch: NARROW / 2, origin: 54.33 - 62.3, seed: 3.1, dents: hail(358, 300, 5, 4, 30, 44, 41) },
  },
  fissure: {
    wide: { w: 1360, h: 440, pitch: WIDE / 2, origin: 103.3 - WIDE / 2, seed: 5.3, dents: [] },
    narrow: { w: 358, h: 300, pitch: NARROW / 2, origin: 54.33 - 62.3, seed: 5.3, dents: [] },
  },
};

const VERT = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FRAG = `
precision highp float;
uniform vec2 uSize; uniform float uScale, uPitch, uOrigin, uSeed, uTip, uWarp; uniform vec2 uTipPos; uniform vec4 uDents[40];
float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
float push(vec2 d, float s, float ratio, float a){
  float c=cos(a), n=sin(a); vec2 q=vec2(c*d.x+n*d.y, (-n*d.x+c*d.y)/ratio);
  float e=exp(-dot(q,q)/(2.*s*s)); vec2 g=vec2(q.x, q.y/ratio)*e; return c*g.x-n*g.y;
}
vec3 paint(float u, float v, vec2 p, float tight){
  float l=.5+.5*cos(6.28318*u), core=smoothstep(.86,.995,l), halo=smoothstep(0.,1.,l); halo*=halo;
  float fade=mix(1.,.42,smoothstep(.35,1.1,v));
  float body=.18+.42*noise(vec2(p.x*.0014,p.y*.002)+3.+uSeed)+.18*(1.-v);
  vec3 col=mix(vec3(.008,.055,.135),vec3(.045,.225,.47),body);
  col=mix(col,vec3(.47,.57,.68),halo*.78*fade*tight); col=mix(col,vec3(.985,.995,.985),core*mix(1.,.62,smoothstep(.4,1.1,v)));
  return col+step(.992,hash(floor(p*1.7)))*.07*(halo+.1);
}
#ifdef CRACK
float crack(float y, float k){ return uSize.x*.665-(y-uSize.y*.5)*.46+(noise(vec2(y*.011/k,2.3+uSeed))-.5)*84.*k+(noise(vec2(y*.045/k,9.1+uSeed))-.5)*15.*k+(noise(vec2(y*.13/k,4.7+uSeed))-.5)*4.*k; }
// Un trait de métal nu, net, sans relief
vec3 scratch(vec3 col, float d, float w, vec2 p, float v, float k){
  float ad=abs(d), glint=.55+.45*noise(vec2(p.y*.09/k,p.x*.02)+4.); vec3 metal=mix(vec3(.52,.57,.62),vec3(.93,.95,.96),glint)*(1.-.25*v);
  col=mix(col,vec3(.004,.02,.05),(1.-smoothstep(w+.2,w+1.9,ad))*.62); return mix(col,metal,1.-smoothstep(w-.55,w+.55,ad));
}
#endif
void main(){
  vec2 p=vec2(gl_FragCoord.x,uSize.y*uScale-gl_FragCoord.y)/uScale; float v=p.y/uSize.y;
  float shift=(noise(p*.045)-.5)*1.1; vec3 col;
#ifdef CRACK
  float k=uSize.y/560., d=(p.x-crack(p.y,k))*.90, side=sign(d);
  shift+=side*uPitch*.17*exp(-abs(d)/(uPitch*1.5));
  shift+=(noise(vec2(p.x*.004,p.y*.007)+uSeed)-.5)*5.;
  col=paint((p.x+shift-uOrigin)/uPitch,v,p,1.);
  col=scratch(col,d,mix(.7,1.7,noise(vec2(p.y*.03/k,1.7+uSeed)))*mix(1.,k,.35),p,v,k);
  for(int i=0;i<2;i++){
    float f=float(i), y0=uSize.y*(i==0?.30:.66), dir=i==0?1.:-1., len=uPitch*(i==0?.95:.7);
    vec2 q=p-vec2(crack(y0,k),y0); float along=q.x*dir;
    float yy=along*(i==0?.42:.30)+(noise(vec2(along*.03/k,20.+f*7.+uSeed))-.5)*16.*k;
    float on=smoothstep(0.,2.,along)*(1.-smoothstep(len*.55,len,along));
    if(on>0.) col=scratch(col,(q.y-yy)*.92,.85*on,p,v,k);
  }
#else
  for(int i=0;i<40;i++){
    vec4 k=uDents[i]; vec2 d=p-k.xy; float r=k.z;
    if(k.w!=0. && dot(d,d)<r*r*14.){ shift-=k.w*2.9*push(d,r*.52,1.12,-.3); shift+=k.w*.5*push(d,r*1.2,1.1,-.3); }
  }
  shift-=uTip*1.15*push(p-uTipPos,14.,1.,0.);
  // Une tôle grêlée ondule un peu partout, une tôle reprise plus du tout
  shift+=(noise(vec2(p.x*.004,p.y*.007)+uSeed)-.5)*10.*uWarp;
  col=paint((p.x+shift-uOrigin)/uPitch,v,p,.8);
#endif
  gl_FragColor=vec4(col,1.);
}`;

export function mountPanel(root: HTMLElement) {
  const kind = root.dataset.tole as PanelKind;
  const button = root.querySelector<HTMLButtonElement>('[data-panel-go]');
  const status = root.querySelector<HTMLElement>('[data-panel-status]');
  const next = root.querySelector<HTMLElement>('[data-panel-next]');
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  const gl = canvas.getContext('webgl', { antialias: false, powerPreference: 'low-power' });
  if (!gl) return;

  const live = document.documentElement.classList.contains('motion');
  const shader = (type: number, source: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, source);
    gl.compileShader(s);
    return s;
  };
  const program = gl.createProgram()!;
  gl.attachShader(program, shader(gl.VERTEX_SHADER, VERT));
  gl.attachShader(program, shader(gl.FRAGMENT_SHADER, (kind === 'fissure' ? '#define CRACK\n' : '') + FRAG));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.bindAttribLocation(program, 0, 'a');
  gl.vertexAttribPointer(gl.getAttribLocation(program, 'a'), 2, gl.FLOAT, false, 0, 0);
  const at = (name: string) => gl.getUniformLocation(program, name);
  const u = { size: at('uSize'), scale: at('uScale'), pitch: at('uPitch'), origin: at('uOrigin'), seed: at('uSeed'), tip: at('uTip'), warp: at('uWarp'), tipPos: at('uTipPos'), dents: at('uDents[0]') };

  interface Dent { x: number; y: number; r: number; full: number; depth: number; target: number; wait: number }
  const wide = matchMedia('(min-width: 900px)');
  const data = new Float32Array(160);
  const pointer = { x: 0, y: 0, inside: false, drive: 0 };
  const tip = { x: 0, y: 0, force: 0 };
  let spec = specs[kind].wide;
  let dents: Dent[] = [];
  let time = 0, lamp = 0, quality = 1, idle = 0, flat = false, visible = false, frame = 0, last = 0;
  let slow = 0, counted = 0, odd = false, drawn = 0;

  function setup() {
    spec = specs[kind][wide.matches ? 'wide' : 'narrow'];
    dents = spec.dents.map(([x, y, r, full]) => ({ x, y, r, full, depth: full, target: full, wait: 0 }));
    size();
  }
  function size() {
    // Des lignes douces se contentent de peu, un trait fin demande toute la définition de l'écran
    const scale = Math.min(devicePixelRatio || 1, kind === 'fissure' ? 2 : 1.25) * quality;
    canvas.width = Math.round(spec.w * scale);
    canvas.height = Math.round(spec.h * scale);
    gl!.viewport(0, 0, canvas.width, canvas.height);
    gl!.uniform2f(u.size, spec.w, spec.h);
    gl!.uniform1f(u.scale, canvas.width / spec.w);
    gl!.uniform1f(u.pitch, spec.pitch);
    gl!.uniform1f(u.seed, spec.seed);
  }

  function draw() {
    data.fill(0);
    dents.forEach((d, i) => data.set([d.x, d.y, d.r, d.depth], i * 4));
    gl!.uniform4fv(u.dents, data);
    gl!.uniform1f(u.origin, spec.origin + lamp);
    gl!.uniform1f(u.tip, tip.force);
    gl!.uniform1f(u.warp, dents.length ? dents.reduce((sum, d) => sum + d.depth / d.full, 0) / dents.length : 1);
    gl!.uniform2f(u.tipPos, tip.x, tip.y);
    gl!.drawArrays(gl!.TRIANGLES, 0, 3);
  }

  /** L'image est recadrée pour remplir son cadre, le pointeur doit l'être aussi. */
  function place(e: PointerEvent) {
    const box = canvas.getBoundingClientRect();
    const k = Math.max(box.width / spec.w, box.height / spec.h);
    pointer.x = (e.clientX - box.left - box.width / 2) / k + spec.w / 2;
    pointer.y = (e.clientY - box.top - box.height / 2) / k + spec.h / 2;
  }
  const reach = (extra: number) => dents.forEach((d) => {
    if (d.target && Math.hypot(d.x - pointer.x, d.y - pointer.y) < d.r * extra) { d.target = 0; d.wait = 0; idle = 0; }
  });

  /** Tout reprendre, de gauche à droite. */
  function flatten() {
    idle = 0;
    dents.forEach((d) => { d.wait = live ? (d.x / spec.w) * 1.5 + (d.y / spec.h) * 0.25 : 0; d.target = 0; });
    if (!live) { dents.forEach((d) => { d.depth = 0; }); draw(); settle(); }
  }
  function settle() {
    flat = true;
    idle = 0;
    if (button) { button.dataset.done = ''; button.querySelector('span')!.textContent = 'C’est redressé'; }
    if (status) status.textContent = 'Les impacts sont partis, les lignes sont droites.';
    // On laisse voir le résultat, puis on propose de montrer la sienne
    setTimeout(() => { if (flat && button && next) swap(button, next); }, 1600);
    if (!live) setTimeout(storm, 9000);
  }
  /** Une autre averse. Les impacts retombent dans le désordre. */
  function storm() {
    if (next?.matches(':hover, :focus-visible')) { idle = 0; return; }
    if (button && next) swap(next, button);
    flat = false;
    idle = 0;
    dents.forEach((d) => { d.wait = live ? Math.random() * 1.6 : 0; d.target = d.full; if (!live) d.depth = d.full; });
    if (button) { delete button.dataset.done; button.querySelector('span')!.textContent = button.dataset.label!; }
    if (!live) draw();
  }

  function step(now: number) {
    frame = requestAnimationFrame(step);
    const delta = Math.min(now - last, 64);
    last = now;
    const dt = delta / 1000;
    time += dt;
    idle += dt;
    // Sur un appareil lent, on baisse la définition plutôt que la fluidité
    slow += delta;
    if (++counted === 40) {
      if (time > 1.5 && slow / counted > 22 && quality > 0.5) { quality *= 0.75; size(); }
      slow = counted = 0;
    }
    let busy = pointer.inside || tip.force > 0.002;
    const sway = Math.sin(time * 0.6) * spec.pitch * 0.11 * calm();
    const aim = kind === 'fissure' && pointer.inside ? (pointer.x / spec.w - 0.5) * spec.pitch * 1.1 : sway;
    lamp += (aim - lamp) * (1 - Math.exp(-dt * (pointer.inside ? 7 : 2.5)));
    if (kind === 'grele') {
      tip.x += (pointer.x - tip.x) * (1 - Math.exp(-dt * 16));
      tip.y += (pointer.y - tip.y) * (1 - Math.exp(-dt * 16));
      pointer.drive *= Math.exp(-dt * 2.2);
      tip.force += ((pointer.inside ? pointer.drive : 0) - tip.force) * (1 - Math.exp(-dt * 7));
      if (pointer.inside) reach(1);
      dents.forEach((d) => {
        if (d.wait > 0) { d.wait -= dt; busy = true; return; }
        // Un grêlon frappe d'un coup, l'outil repousse en douceur
        d.depth += (d.target - d.depth) * (1 - Math.exp(-dt * (d.target ? 26 : 7)));
        if (Math.abs(d.target - d.depth) < 0.004) d.depth = d.target; else busy = true;
      });
      if (!flat && dents.every((d) => !d.target && !d.depth)) settle();
      if (idle > 9 && !pointer.inside && dents.some((d) => !d.target)) storm();
    }
    // La lampe qui se balance se contente d'une image sur deux. Une fois posée, plus rien n'est redessiné.
    odd = !odd;
    const moved = Math.abs(lamp - drawn) > 0.01;
    if (busy ? moved || kind === 'grele' : moved && odd) { draw(); drawn = lamp; }
  }
  const run = () => {
    cancelAnimationFrame(frame);
    if (visible && !document.hidden) { last = performance.now(); frame = requestAnimationFrame(step); }
  };

  setup();
  draw();
  root.append(canvas);
  requestAnimationFrame(() => { canvas.dataset.ready = ''; });
  if (button) { button.hidden = false; button.addEventListener('click', flatten); }
  wide.addEventListener('change', () => { setup(); draw(); });
  if (!live) return;

  root.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    if (!pointer.inside) { place(e); tip.x = pointer.x; tip.y = pointer.y; }
    place(e);
    pointer.drive = 1;
    pointer.inside = !(e.target as Element).closest('button');
  }, { passive: true });
  root.addEventListener('pointerleave', () => { pointer.inside = false; });
  // Au doigt, un appui efface ce qui est dessous, le défilement reste libre
  root.addEventListener('click', (e) => {
    if ((e.target as Element).closest('button') || kind !== 'grele') return;
    place(e as PointerEvent);
    reach(1.5);
  });
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; run(); }).observe(root);
  document.addEventListener('visibilitychange', run);
}
