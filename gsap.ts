import type { gsap as GsapType } from 'gsap';

type ScrollTriggerType = typeof import('gsap/ScrollTrigger')['ScrollTrigger'];

interface GsapBundle {
  gsap: typeof GsapType;
  ScrollTrigger: ScrollTriggerType;
}

let pending: Promise<GsapBundle> | null = null;

/**
 * Loads GSAP and ScrollTrigger on demand, once per session.
 *
 * Keeping this in one place means the library stays out of the initial bundle
 * and the plugin is only registered a single time, however many components
 * end up animating with it.
 */
export function loadGsap(): Promise<GsapBundle> {
  if (!pending) {
    pending = Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        gsap.registerPlugin(ScrollTrigger);
        return { gsap, ScrollTrigger };
      },
    );
  }
  return pending;
}
