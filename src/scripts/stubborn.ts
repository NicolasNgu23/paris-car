// La tôle de la page 404. On appuie, elle remonte un peu, puis la bosse revient. Celle-ci, on ne la redressera pas.
import { calm, onWake } from './calm';
import { createReflection } from './reflection';

const answers = ['Elle revient', 'Encore raté', 'Rien à faire', 'Elle tient bon'];

export function mountStubborn(root: HTMLElement) {
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  const reflection = createReflection(canvas);
  if (!reflection) return;
  const push = root.querySelector<HTMLButtonElement>('[data-push]')!;
  const label = root.querySelector<HTMLElement>('[data-push-label]')!;
  const status = root.querySelector<HTMLElement>('[data-push-status]')!;
  const live = document.documentElement.classList.contains('motion');
  const css = (name: string) => parseFloat(getComputedStyle(root).getPropertyValue(name)) || 0;

  let w = 0, h = 0, pitch = 1, origin = 0, dent = { x: 0, y: 0, r: 1 };
  let depth = 1, speed = 0, goal = 1, time = 0, tries = 0, visible = false, frame = 0, last = 0, timer = 0;

  function measure() {
    w = root.clientWidth;
    h = root.clientHeight;
    pitch = (w + css('--gutter')) / css('--bands');
    origin = pitch / 2 - css('--gutter') / 2;
    const wide = w > 700;
    dent = { x: origin + (wide ? 4.05 : 1.05) * pitch, y: h * 0.44, r: Math.min(pitch * (wide ? 0.8 : 0.72), h * 0.42) };
    push.style.setProperty('--r', `${dent.r}px`);
    push.style.setProperty('--x', `${dent.x}px`);
    push.style.setProperty('--y', `${dent.y}px`);
    reflection!.resize(w, h, pitch, origin);
    draw();
  }
  function draw() {
    const still = live ? calm() : 0;
    const breath = Math.sin(time * 1.1) * still;
    reflection!.draw({
      depth: depth * (1 + breath * 0.045), radius: dent.r, x: dent.x, y: dent.y + breath * dent.r * 0.035,
      tipX: dent.x + Math.cos(time * 0.55) * dent.r * 0.7, tipY: dent.y + Math.sin(time * 0.83) * dent.r * 0.5, tip: 0.5 * still,
      height: h, grain: 0,
    });
  }
  function step(now: number) {
    frame = requestAnimationFrame(step);
    const dt = Math.min(now - last, 48) / 1000;
    last = now;
    time += dt;
    // Un ressort. Le métal remonte sous le doigt puis reprend sa mauvaise forme.
    speed += ((goal - depth) * 150 - speed * 12) * dt;
    depth += speed * dt;
    draw();
    if (!calm() && Math.abs(goal - depth) < 0.001 && Math.abs(speed) < 0.001) rest();
  }
  /** La boucle dort quand plus rien ne bouge et hors de l'écran. Le premier geste la relance. */
  const rest = () => { cancelAnimationFrame(frame); frame = 0; };
  const run = () => {
    if (frame || !live || !visible || document.hidden) return;
    last = performance.now();
    frame = requestAnimationFrame(step);
  };
  onWake(run);

  root.append(canvas);
  measure();
  push.hidden = false;
  push.dataset.hit = '';
  requestAnimationFrame(() => { canvas.dataset.ready = ''; });
  push.addEventListener('click', () => {
    goal = 0.22;
    run();
    clearTimeout(timer);
    timer = window.setTimeout(() => {
      goal = 1;
      run();
      label.textContent = status.textContent = answers[tries++ % answers.length];
      timer = window.setTimeout(() => { label.textContent = 'Appuyez quand même'; }, 2200);
    }, live ? 420 : 0);
  });
  new ResizeObserver(measure).observe(root);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; visible ? run() : rest(); }).observe(root);
  document.addEventListener('visibilitychange', () => (document.hidden ? rest() : run()));
}
