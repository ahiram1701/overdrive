// PORTADA: los navegadores no dejan sonar nada hasta el primer toque. La portada convierte ese toque en la
// entrada al juego: la música empieza con ella y el menú ya aparece sonando. Si el sistema deja sonar solo
// (app instalada en Android o PC), se quita al momento sin pedir nada.
import { G } from './state.js';
import { save } from './save.js';
import { unlockAudio, audioState } from './audio.js';

const SKIP = 'od-nosplash'; // recarga sola por versión nueva: no se vuelve a pedir el toque
export function skipSplashOnce() { try { sessionStorage.setItem(SKIP, '1'); } catch { /* modo privado */ } }
function skipped() {
  try {
    const k = sessionStorage.getItem(SKIP);
    sessionStorage.removeItem(SKIP);
    return !!k;
  } catch { return false; }
}
// ¿hace falta? Con el sonido apagado no hay nada que desbloquear; en ?debug no sale (salvo &splash)
export function wantsSplash(settings, { debug = false, forced = false, skip = false } = {}) {
  if (skip || (debug && !forced)) return false;
  return settings.sound !== false && settings.musicVol !== 0;
}

export function initSplash() {
  const box = document.getElementById('splash');
  const forced = new URLSearchParams(location.search).has('splash');
  if (!wantsSplash(save.settings, { debug: G.debug, forced, skip: skipped() })) { box.remove(); return; }
  box.classList.remove('hidden');
  unlockAudio(); // prepara el audio y prueba a arrancarlo (si el sistema no deja, lo hará el toque)
  if (!audioState()) { box.remove(); return; } // sin Web Audio no hay nada que esperar
  let done = false, poll = 0;
  const close = () => {
    if (done) return;
    done = true;
    clearInterval(poll);
    removeEventListener('keydown', onKey, true);
    box.classList.add('bye');
    setTimeout(() => box.remove(), 420);
  };
  const enter = (e) => { e.preventDefault(); e.stopPropagation(); unlockAudio(); close(); };
  function onKey(e) { if (!['Shift', 'Control', 'Alt', 'Meta', 'Tab', 'Escape'].includes(e.key)) enter(e); }
  box.addEventListener('click', enter); // (click, no pointerdown: con el dedo, solo al levantarlo deja sonar el sistema)
  addEventListener('keydown', onKey, true);
  // si el sistema ya dejó sonar, adentro sin tocar; si no, a los 300 ms se pide el toque
  const t0 = performance.now();
  poll = setInterval(() => {
    if (audioState() === 'running') close();
    else if (performance.now() - t0 > 300) box.classList.add('ask');
  }, 50);
}
