// PORTADA: los navegadores no dejan sonar nada hasta el primer toque. La portada convierte ese toque en la
// entrada al juego: la música empieza con ella y el menú ya aparece sonando. Si el sistema deja sonar solo
// (app instalada en Android o PC), se quita al momento sin pedir nada.
import { G } from './state.js';
import { save } from './save.js';
import { unlockAudio, audioState } from './audio.js';

const SWALLOW_MS = 400; // tras quitarla, cuánto se tragan los clicks que lleguen tarde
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
  // EL TOQUE QUE QUITA LA PORTADA NO LLEGA A NADA DE DEBAJO. El audio arranca al levantar el dedo, pero el click
  // de ese mismo toque llega después (en un móvil cargado, decenas de ms). Si la portada se quitaba en ese hueco,
  // el click caía en el botón de debajo y abría un juego. Por eso: mientras hay un dedo o un clic en curso la
  // portada no se quita sola (espera a su click), sigue tapando durante el fundido y, ya quitada, se tragan los
  // clicks perdidos un momento. Con el teclado, la tecla que la quita no llega a soltarse sobre un botón.
  let done = false, poll = 0, pressing = false, keyHeld = null;
  const swallow = (e) => { e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); };
  const onKeyUp = (e) => { if (e.key === keyHeld) { swallow(e); keyHeld = null; removeEventListener('keyup', onKeyUp, true); } };
  // `touched`: la quitó un toque o un clic. Solo entonces sigue tapando y se tragan los clicks tardíos; si se va
  // sola (el sistema deja sonar) o con el teclado, deja pasar los toques al momento (si no, el primero se perdía)
  const close = (touched = false) => {
    if (done) return;
    done = true;
    clearInterval(poll);
    removeEventListener('keydown', onKey, true);
    box.classList.add('bye');
    if (!touched) box.classList.add('free');
    setTimeout(() => {
      box.remove();
      if (!touched) return;
      addEventListener('click', swallow, true);
      setTimeout(() => removeEventListener('click', swallow, true), SWALLOW_MS);
    }, 420);
  };
  const enter = (e) => { swallow(e); unlockAudio(); close(e.type === 'click'); };
  function onKey(e) {
    if (['Shift', 'Control', 'Alt', 'Meta', 'Tab', 'Escape'].includes(e.key)) return;
    keyHeld = e.key;
    addEventListener('keyup', onKeyUp, true);
    enter(e);
  }
  for (const ev of ['pointerdown', 'touchstart']) box.addEventListener(ev, () => { pressing = true; }, { passive: true });
  box.addEventListener('click', enter); // (click, no pointerdown: con el dedo, solo al levantarlo deja sonar el sistema)
  addEventListener('keydown', onKey, true);
  // si el sistema ya dejó sonar (sin tocar nada), adentro; si no, a los 300 ms se pide el toque
  const t0 = performance.now();
  poll = setInterval(() => {
    if (audioState() === 'running' && !pressing) close();
    else if (performance.now() - t0 > 300) box.classList.add('ask');
  }, 50);
}
