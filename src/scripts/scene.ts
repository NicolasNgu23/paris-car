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
/** Ce qu'il reste à défiler, au moins, pour lire la première phrase. */
const READ = 120;
/** Au-delà de cette vitesse, en pixels par seconde, personne ne lit. */
const FAST = 700;
/** Le temps, en secondes, où la page doit aller moins vite avant qu'une phrase change. */
const SETTLE = 0.08;

export function mountScene(scene: HTMLElement) {
  const $ = <T extends Element>(s: string) => scene.querySelector<T>(s)!;
  const stage = $<HTMLElement>('[data-stage]');
  const panel = $<HTMLElement>('[data-panel]');
  const intro = $<HTMLElement>('[data-intro]');
  const veil = $<HTMLElement>('[data-veil]');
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
  // Ce qui a défilé depuis le haut, en pixels, et la même chose lissée
  let progress = 0;
  let shown = 0;
  let speed = 0;
  let slow = SETTLE;
  let told = -1;
  // `cut` est la hauteur du titre, `room` ce qu'on voit de la tôle dessous, `length` ce qui défile avant que la scène se décroche
  let w = 0, h = 0, cut = 0, room = 0, margin = 0, bar = 0, left = 0, pitch = 1, origin = 0, length = 1;
  /** Sur ordinateur, six bandes au lieu de trois, et le texte est à gauche de la bosse au lieu d'être dessous. */
  let wide = false;
  // Où commence chaque étape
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
    const bands = css('--bands'); // la feuille de style décide seule du passage à l'ordinateur
    wide = bands > 3;
    pitch = (stage.clientWidth - 2 * margin + gutter) / bands;
    origin = margin - gutter / 2 + pitch / 2 - left;
    cut = live ? intro.getBoundingClientRect().height : 0;
    const view = Math.min(h, document.documentElement.clientHeight);
    room = view - bar - cut;
    length = Math.max(1, scene.offsetHeight - stage.offsetHeight);
    step2 = Math.min(Math.max(START + (length - START) / 3, cut * 0.92), length * 0.6);
    step3 = (step2 + length) / 2;
    // La première étape arrive au premier geste, pendant que le titre est encore là. On a donc toujours quelque chose à lire.
    // Sur un écran bas, elle attend que la tôle soit montée derrière elle. Sur un téléphone, le texte est sous la bosse
    // et il en parle, il attend donc qu'elle soit passée au-dessus de lui.
    const under = parseFloat(getComputedStyle(steps[0].closest('.scene__steps')!).bottom) || 0;
    const top = view - under - steps[0].offsetHeight - 16;
    const covers = (y: number) => { const d = dent(y / cut); return !wide && cut - y + d.y + d.r > top; };
    step1 = Math.max(START, cut - top);
    while (step1 < step2 - READ && covers(step1)) step1 += 8;
    step1 = Math.min(step1, step2 - READ);
    for (const el of next ? [push, next] : [push]) el.style.setProperty('--r', `${dent(0).r}px`);
    reflection!.resize(w, h, pitch, origin, quality);
  }

  /** Ce qui a défilé, de 0 en haut à `length` quand la scène se décroche. La barre d'adresse du téléphone n'y change rien. */
  const advance = () => Math.min(length, Math.max(0, -scene.getBoundingClientRect().top));

  /** La bosse est toujours posée sur une ligne de lumière, c'est ce qui la rend visible. */
  function dent(open: number) {
    const x = origin + (wide ? 4 : 1) * pitch + pitch * 0.05;
    const from = live ? room * (wide ? 0.44 : 0.42) : h * 0.45;
    // Le rayon suit l'écart entre deux lignes, la boucle garde ainsi la même allure à toutes les largeurs
    const r = Math.min(pitch * mix(wide ? 0.59 : 0.67, wide ? 0.91 : 0.87, open), (live ? mix(Math.max(room, 60), h, open) : h) * 0.42);
    return { x, y: mix(from, h * (wide ? 0.45 : 0.33), open), r };
  }

  function frame(dt: number) {
    shown += (progress - shown) * (1 - Math.exp(-dt * 9));
    if (Math.abs(progress - shown) < 0.3) shown = progress;
    const p = live ? shown : 0;
    const open = live ? clamp(progress / cut) : 0;
    const scrolled = 1 - smooth(step2, step3 - 20, p);
    const d = dent(open);
    // Au repos, la main qui tient la lampe bouge un peu, le reflet respire
    const still = calm();
    const breath = live ? Math.sin(time * 1.1) * still : 0;
    const depth = mix(press.depth, scrolled, smooth(step1 / 2, step2 * 0.8, p)) * (1 + breath * 0.045);

    if (live) {
      // Les côtés touchent l'écran et le voile est posé avant que le premier texte arrive
      const near = clamp(progress / START), radius = mix(16, 0, open);
      stage.style.clipPath = `inset(0 ${mix(margin, 0, near)}px 0 round ${radius}px ${radius}px 0 0)`;
      veil.style.opacity = String(smooth(step1 - START / 2, step1, progress));
      // Une page lancée ne laisse rien lire. La phrase attend qu'elle ralentisse, sinon elle clignote.
      const due = progress < step1 ? -1 : progress < step2 ? 0 : progress < step3 ? 1 : 2; // la dernière attend que les lignes soient droites
      if (slow >= SETTLE) told = due;
      steps.forEach((s, i) => { s.toggleAttribute('data-active', i === told); s.toggleAttribute('data-past', i < told); });
    }

    // La pointe de l'outil. Elle suit le pointeur, sinon elle cherche la bosse toute seule.
    const working = smooth(step2 - 27, step2 + 27, p) * (1 - smooth(step3 - 27, step3 + 27, p));
    const wander = { x: d.x + Math.cos(time * 0.55) * d.r * 0.75, y: d.y + Math.sin(time * 0.83) * d.r * 0.55 };
    const under = { x: d.x + Math.cos(p * 0.044) * d.r * 0.3, y: d.y + Math.sin(p * 0.035) * d.r * 0.3 }; // un tour tous les 140 px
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
    const shows = !live || (progress < step1 && room > 110);
    if (next && push.hidden && 'done' in push.dataset) next.hidden = !shows;
    if (shows) for (const el of next && !next.hidden ? [push, next] : [push]) {
      el.style.setProperty('--x', `${d.x + (live ? 0 : left)}px`);
      el.style.setProperty('--y', `${d.y + (live ? 0 : panel.offsetTop)}px`);
    }
    push.toggleAttribute('data-hidden', !shows);
    push.tabIndex = shows ? 0 : -1;
    if (p > step2 && press.depth < 1) renew();

    reflection!.draw({
      depth, radius: d.r,
      x: d.x + (live ? Math.cos(time * 0.7) * d.r * 0.02 * still : 0),
      y: d.y + breath * d.r * 0.035,
      tipX: tip.x, tipY: tip.y, tip: tip.force + press.kick,
      height: h - mix(cut, 0, open),
      grain: cut,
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
    Object.assign(pointer, { x: e.clientX - box.left, y: e.clientY - box.top, drive: 1, inside: true });
  }, { passive: true });
  stage.addEventListener('pointerleave', () => { pointer.inside = false; });

  // Le texte aussi, l'horaire se raccourcit une fois l'heure connue et la tôle remonte d'autant
  // Mesurer efface la tôle. On la redessine dans la même image, sinon elle clignote.
  const fit = () => { measure(); progress = advance(); frame(0); run(visible); };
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
    const before = progress;
    progress = advance();
    speed = mix(speed, Math.abs(progress - before) / Math.max(dt, 0.004), 0.5);
    slow = speed < FAST ? slow + dt : 0;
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
    gsap.delayedCall(shown > 20 ? 0 : 0.25, () => { push.hidden = false; hit(); });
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
