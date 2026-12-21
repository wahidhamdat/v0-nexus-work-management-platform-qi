/**
 * Runs in the head, before first paint.
 *  - .js on <html> so scroll-reveal never hides content from a browser that
 *    cannot animate it.
 *  - a stored theme choice applied before anything renders, so a reader who
 *    picked light on a dark machine never sees a flash of the other one.
 */
export const BOOT = `document.documentElement.classList.add('js');
try{var t=localStorage.getItem('monakes-theme');if(t)document.documentElement.setAttribute('data-theme',t);}catch(e){}`
