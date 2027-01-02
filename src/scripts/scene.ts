// La signature du site. Une seule variable, la profondeur de la bosse, commande tout.
// Elle vient du doigt (on appuie, la tôle remonte) puis du défilement.
import { gsap } from 'gsap';
import { calm, onWake } from './calm';
import { pace } from './pace';
import { createReflection } from './reflection';
import { swap } from './swap';

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Les pixels à défiler avant la première étape. */
const START = 96;

export function mountScene(scene: HTMLElement) {
  const $ = <T extends Element>(s: string) => scene.querySelector<T>(s)!;
  const stage = $<HTMLElement>('[data-stage]');
  const panel = $<HTMLElement>('[data-panel]');
  const intro = $<HTMLElement>('[data-intro]');
  const canvas = $<HTMLCanvasElement>('[data-canvas]');
  const push = $<HTMLButtonElement>('[data-push]');
  const label = $<HTMLElement>('[data-push-label]');
  const status = $<HTMLElement>('[data-push-status]');
  const next = scene.querySelector<HTMLAnchorElement>('[data-push-next]');
  const steps = [...scene.querySelectorAll<HTMLElement>('[data-step]')];
  const actions = document.querySelector<HTMLElement>('.bar');

  const reflection = createReflection(canvas);
  if (!reflection) {
    // Sans WebGL, la page reprend sa version fixe avec une image du reflet. Le panneau garde sa place à l'écran,
    // mais son cadre change d'origine et le navigateur compterait un saut de 0,40. Un panneau neuf remplace donc l'ancien.
    document.documentElement.classList.remove('motion');
    const fixed = panel.cloneNode(true) as HTMLElement;
    fixed.insertAdjacentHTML('beforeend', fixed.querySelector('noscript')?.textContent ?? '');
    panel.replaceWith(fixed);
    return;
  }

  const live = document.documentElement.classList.contains('motion');
  stage.dataset.live = '';
  const css = (name: string) => parseFloat(getComputedStyle(stage).getPropertyValue(name)) || 0;

  const press = { depth: live ? 0 : 1, kick: 0 };
  // `drive` vaut 1 quand le pointeur bouge et retombe quand il s'arrête. Une main immobile ne pousse pas.
  const pointer = { x: 0, y: 0, inside: false, drive: 0 };
  const tip = { x: 0, y: 0, force: 0 };
  let progress = 0;
  let shown = 0;
  let w = 0, h = 0, cut = 0, room = 0, margin = 0, bar = 0, left = 0, pitch = 1, origin = 0, length = 1;
  // Où commence chaque étape, sur une course qui va de 0 à 1
  let step1 = 0, step2 = 0, step3 = 0;
  let visible = true;
  let running = false;
  let time = 0;
  let quality = 1;

  function measure() {
    const box = (live ? stage : panel).getBoundingClientRect();
    w = box.width;
    h = box.height;
    left = live ? 0 : box.left;
    margin = css('--margin');
    bar = actions?.offsetHeight ?? 0; // mesurée, elle suit la taille de texte du visiteur et disparaît sur ordinateur
    const gutter = css('--gutter');
    pitch = (stage.clientWidth - 2 * margin + gutter) / css('--bands');
    origin = margin - gutter / 2 + pitch / 2 - left;
    cut = live ? intro.offsetTop + intro.offsetHeight : 0;
    room = h - bar - cut;
    length = Math.max(1, scene.offsetHeight - stage.offsetHeight);
    // La première étape arrive au premier geste, pendant que le titre est encore là. On a donc toujours quelque chose à lire.
    // Sur un écran bas, elle attend que le titre lui laisse la place, sinon elle s'écrirait au-dessus de la tôle.
    const third = (length - START) / 3;
    const top = (steps[0].offsetParent as HTMLElement | null)?.offsetTop ?? h;
    const clear = 1 - (top + steps[0].offsetTop - 16) / Math.max(1, cut);
    step2 = (START + third) / length;
    step3 = (START + 2 * third) / length;
    step1 = Math.max(START / length, step2 * Math.min(0.9, clear));
    stage.style.setProperty('--cut', `${cut}px`);
    for (const el of next ? [push, next] : [push]) el.style.setProperty('--r', `${dent(0).r}px`);
    reflection!.resize(w, h, pitch, origin, quality);
  }

  /** Où en est la scène, de 0 en haut à 1 quand elle se décroche. La barre d'adresse du téléphone n'y change rien. */
  const advance = () => clamp(-scene.getBoundingClientRect().top / length);

  /** La bosse est toujours posée sur une ligne de lumière, c'est ce qui la rend visible. */
  function dent(open: number) {
    const wide = w >= 860;
    const x = origin + (wide ? 4 : 1) * pitch + pitch * 0.05;
    const from = live ? cut + room * (wide ? 0.44 : 0.42) : h * 0.45;
    // Le rayon suit l'écart entre deux lignes, la boucle garde ainsi la même allure à toutes les largeurs
    const r = Math.min(pitch * mix(wide ? 0.59 : 0.67, wide ? 0.91 : 0.87, open), (live ? mix(Math.max(room, 60), h, open) : h) * 0.42);
    return { x, y: mix(from, h * (wide ? 0.45 : 0.33), open), r };
  }

  function frame(dt: number) {
    shown += (progress - shown) * (1 - Math.exp(-dt * 9));
    if (Math.abs(progress - shown) < 0.0004) shown = progress;
    const p = live ? shown : 0;
    // Le titre et le bord de la tôle suivent le doigt, comme une page ordinaire. Seul ce qui arrive au métal est lissé.
    const touch = live ? progress : 0;
    const open = clamp(touch / step2);
    const scrolled = 1 - smooth(step2, step3 - 0.02, p);
    const d = dent(open);
    // Au repos, la main qui tient la lampe bouge un peu, le reflet respire
    const still = calm();
    const breath = live ? Math.sin(time * 1.1) * still : 0;
    const depth = mix(press.depth, scrolled, smooth(step1 / 2, step2 * 0.8, p)) * (1 + breath * 0.045);

    if (live) {
      // Les côtés touchent l'écran avant que le premier texte arrive, sinon il collerait au bord de la tôle
      const inset = mix(margin, 0, clamp(touch / step1)), radius = mix(16, 0, open);
      panel.style.clipPath = `inset(${mix(cut, 0, open)}px ${inset}px 0 round ${radius}px ${radius}px 0 0)`;
      // La tôle pousse le titre devant elle, elle ne passe jamais dessus
      intro.style.transform = `translate3d(0, ${-cut * open}px, 0)`;
      intro.style.visibility = open === 1 ? 'hidden' : '';
      const active = touch < step1 ? -1 : touch < step2 ? 0 : touch < step3 ? 1 : 2; // la dernière étape attend que les lignes soient droites
      stage.toggleAttribute('data-told', active >= 0);
      steps.forEach((s, i) => { s.toggleAttribute('data-active', i === active); s.toggleAttribute('data-past', i < active); });
    }

    // La pointe de l'outil. Elle suit le pointeur, sinon elle cherche la bosse toute seule.
    const working = smooth(step2 - 0.03, step2 + 0.03, p) * (1 - smooth(step3 - 0.03, step3 + 0.03, p));
    const wander = { x: d.x + Math.cos(time * 0.55) * d.r * 0.75, y: d.y + Math.sin(time * 0.83) * d.r * 0.55 };
    const under = { x: d.x + Math.cos(p * 90) * d.r * 0.3, y: d.y + Math.sin(p * 70) * d.r * 0.3 };
    const aim = working > 0.01 ? under : pointer.inside ? pointer : wander;
    const follow = 1 - Math.exp(-dt * (pointer.inside ? 14 : 5));
    tip.x += (aim.x - tip.x) * follow;
    tip.y += (aim.y - tip.y) * follow;
    // Une fois la tôle reprise, plus rien n'y touche, les lignes restent droites
    pointer.drive *= Math.exp(-dt * 2.2);
    const force = working > 0.01 ? working : pointer.inside ? pointer.drive : live ? 0.55 * smooth(0.04, 0.3, depth) * still : 0;
    tip.force += (force - tip.force) * (1 - Math.exp(-dt * 6));

    // Le cercle suit la bosse tant qu'on le voit. Ensuite, il n'y a plus rien à calculer pour lui.
    // Sur un téléphone couché, il n'a pas la place de s'afficher sous le titre, la scène commence alors au défilement.
    const near = touch < step1 && (!live || room > 110);
    if (next && push.hidden && 'done' in push.dataset) next.hidden = !near;
    if (near) for (const el of next && !next.hidden ? [push, next] : [push]) {
      el.style.setProperty('--x', `${d.x + (live ? 0 : left)}px`);
      el.style.setProperty('--y', `${d.y + (live ? 0 : panel.offsetTop)}px`);
    }
    push.toggleAttribute('data-hidden', !near);
    push.tabIndex = near ? 0 : -1;
    if (p > step2 && press.depth < 1) renew();

    reflection!.draw({
      depth, radius: d.r,
      x: d.x + (live ? Math.cos(time * 0.7) * d.r * 0.02 * still : 0),
      y: d.y + breath * d.r * 0.035,
      tipX: tip.x, tipY: tip.y, tip: tip.force + press.kick,
      top: live ? mix(cut, 0, open) : 0,
      height: live ? h - mix(cut, 0, open) : h,
    });
  }

  /** Le choc. La tôle s'enfonce d'un coup et les lignes se tordent. */
  function hit() {
    run(visible);
    gsap.to(press, { depth: 1, duration: 0.55, ease: 'back.out(1.8)', overwrite: true, onComplete: () => { push.dataset.hit = ''; } });
  }

  let timer = 0;
  function onPush() {
    if (press.depth < 0.02) return;
    if (live) run(true);
    push.dataset.hit = ''; // un appui pendant le choc coupe la fin du choc, le libellé doit venir quand même
    const target = press.depth > 0.4 ? press.depth - 0.36 : 0;
    if (live) {
      gsap.to(press, { depth: target, duration: 0.7, ease: 'power3.out', overwrite: true });
      gsap.fromTo(press, { kick: 0.8 }, { kick: 0, duration: 0.5, ease: 'power2.out' });
    } else {
      press.depth = target;
      frame(0);
    }
    clearTimeout(timer);
    if (target > 0) {
      label.textContent = 'Encore';
      status.textContent = 'La tôle remonte, encore un appui.';
      return;
    }
    push.dataset.done = '';
    label.textContent = 'C’est redressé';
    status.textContent = 'La bosse est partie, les lignes sont droites.';
    // On laisse voir le résultat, puis on propose de montrer la sienne
    timer = window.setTimeout(() => {
      if (next) swap(push, next);
      if (live) run(visible); else frame(0); // le bouton qui arrive prend sa place, même si la tôle dort
    }, 1800);
  }
  /** Une autre voiture arrive, avec sa bosse. Toujours hors de la vue, rien ne revient tout seul sous les yeux. */
  function renew() {
    clearTimeout(timer);
    gsap.killTweensOf(press);
    Object.assign(press, { depth: 1, kick: 0 });
    push.hidden = false;
    push.dataset.hit = '';
    delete push.dataset.done;
    label.textContent = 'Appuyez sur la bosse';
  }

  measure();
  push.addEventListener('click', onPush);
  const first = dent(0);
  Object.assign(tip, first);

  if (!live) {
    push.hidden = false;
    push.dataset.hit = '';
    new ResizeObserver(() => { measure(); frame(0); }).observe(panel);
    new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting || press.depth === 1) return;
      if (next) next.hidden = true;
      renew();
      frame(0);
    }).observe(panel);
    canvas.dataset.ready = '';
    return;
  }

  shown = progress = advance();

  stage.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    const box = stage.getBoundingClientRect();
    pointer.x = e.clientX - box.left;
    pointer.y = e.clientY - box.top;
    pointer.drive = 1;
    pointer.inside = pointer.y > cut * (1 - clamp(progress / step2));
  }, { passive: true });
  stage.addEventListener('pointerleave', () => { pointer.inside = false; });

  // Le texte aussi, l'horaire se raccourcit une fois l'heure connue et la tôle remonte d'autant
  // Mesurer efface la tôle. On la redessine dans la même image, sinon elle clignote.
  const fit = () => { measure(); frame(0); run(visible); };
  const sizes = new ResizeObserver(fit);
  [stage, intro].forEach((el) => sizes.observe(el));
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; run(visible); }).observe(scene);
  document.fonts?.ready.then(fit);

  // Sur un appareil lent, on baisse la définition du reflet plutôt que la fluidité, en trois crans au plus
  const watch = pace(() => { if (quality > 0.5) { quality *= 0.75; measure(); frame(0); } });

  let ready = false;
  function tick(_: number, delta: number) {
    const dt = Math.min(delta, 64) / 1000;
    time += dt;
    progress = advance();
    frame(dt);
    if (ready) {
      if (time > 1.5) watch(delta);
      // `isTweening` ignore un mouvement créé à l'instant, `getTweensOf` le voit déjà
      if (!calm() && progress === shown && tip.force < 0.005 && !gsap.getTweensOf(press).length) run(false);
      return;
    }
    ready = true;
    canvas.dataset.ready = '';
    // Les lignes arrivent droites, puis la bosse les tord
    gsap.delayedCall(shown > 0.02 ? 0 : 0.25, () => { push.hidden = false; hit(); });
  }
  /** La boucle dort quand plus rien ne bouge et hors de l'écran. Le premier geste la relance. */
  function run(on: boolean) {
    if (on === running) return;
    running = on;
    gsap.ticker[on ? 'add' : 'remove'](tick);
  }
  onWake(() => run(visible));
  run(true);
}
