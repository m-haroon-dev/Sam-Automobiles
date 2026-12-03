import React, {useEffect, useRef} from 'react';

// A short cinematic film of a red sports car, cut from free-licence Mixkit clips (see public/assets/hero-film/SOURCE.txt).
const CLIPS = ['garage', 'taillight', 'wheel', 'rear', 'road'], FADE = 0.8;
const POSTER = '/assets/hero-film/poster.webp';

// 720p everywhere, phones included, so the film stays sharp on high-density screens. Visitors who asked to save data,
// or who are on a slow connection, get the light 360p cuts instead.
function lightFilm() {
  const link = navigator.connection;
  return Boolean(link && (link.saveData || /(^|-)2g|3g/.test(link.effectiveType || '')));
}
const clip = (name, light) => '/assets/hero-film/' + name + (light ? '-360' : '-720') + '.mp4';

// Inner-page hero: the page's own heading and intro over the film. Two stacked videos crossfade from one clip to the
// next. The incoming clip is loaded ahead and only faded in once it is actually playing, so phones never flash the
// poster or black between cuts. The film plays only while the hero is on screen and the tab is visible; if the phone
// blocks autoplay (iOS Low Power Mode, for instance) it starts on the visitor's first tap. With reduced motion it
// stays on the still poster.
export function PageHero({className = '', children}) {
  const first = useRef(null), second = useRef(null);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const light = lightFilm(), layers = [first.current, second.current];
    let index = 0, active = 0, fading = false, onScreen = true, timers = [];
    const later = (fn, ms) => timers.push(setTimeout(fn, ms));
    const load = (v, name) => { v.src = clip(name, light); v.load(); };
    // iOS Safari needs the attributes themselves, not just the properties, to play inline without a tap.
    layers.forEach(v => { v.muted = true; v.defaultMuted = true; v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('webkit-playsinline', ''); });
    load(layers[0], CLIPS[0]);
    load(layers[1], CLIPS[1]);
    layers[0].classList.add('is-on');

    const playing = () => onScreen && !document.hidden;
    const play = v => { const p = v.play(); if (p) p.catch(() => {}); };
    const next = () => {
      if (fading) return;
      fading = true;
      const from = layers[active], to = layers[1 - active];
      let swapped = false;
      const swap = () => {
        if (swapped) return;
        swapped = true;
        to.classList.add('is-on'); from.classList.remove('is-on');
        later(() => {
          from.pause();
          index = (index + 1) % CLIPS.length; active = 1 - active; fading = false;
          load(from, CLIPS[(index + 1) % CLIPS.length]);
        }, FADE * 1000);
      };
      to.currentTime = 0;
      to.addEventListener('playing', swap, {once: true});
      if (playing()) play(to);
      later(swap, 2500); // never hang on a clip that cannot start
    };
    const tick = e => { const v = e.target; if (v === layers[active] && v.duration && v.duration - v.currentTime < FADE) next(); };
    layers.forEach(v => { v.addEventListener('timeupdate', tick); v.addEventListener('ended', tick); });

    const update = () => { if (playing()) play(layers[active]); else layers.forEach(l => l.pause()); };
    const firstTouch = () => { update(); document.removeEventListener('touchstart', firstTouch); document.removeEventListener('click', firstTouch); };
    document.addEventListener('touchstart', firstTouch, {passive: true});
    document.addEventListener('click', firstTouch);
    const watcher = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; update(); });
    watcher.observe(layers[0]);
    document.addEventListener('visibilitychange', update);
    update();
    return () => {
      timers.forEach(clearTimeout); watcher.disconnect();
      document.removeEventListener('visibilitychange', update);
      document.removeEventListener('touchstart', firstTouch); document.removeEventListener('click', firstTouch);
      layers.forEach(v => { v.removeEventListener('timeupdate', tick); v.removeEventListener('ended', tick); v.pause(); });
    };
  }, []);

  const video = ref => <video ref={ref} className="page-hero-video" poster={POSTER} muted playsInline preload="auto" disablePictureInPicture disableRemotePlayback aria-hidden="true" tabIndex={-1}/>;
  return <section className="page-hero dark" style={{backgroundImage: `url(${POSTER})`}}>
    {video(first)}{video(second)}
    <div className="page-hero-shade" aria-hidden="true"/>
    <div className={('page-intro wrap ' + className).trim()}>{children}</div>
  </section>;
}
