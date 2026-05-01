import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Creates a GSAP scroll-triggered fade-in animation for a target element.
 * Usage: call inside a useEffect with a ref to the target DOM element.
 */
export function fadeInOnScroll(
  target: HTMLElement,
  options?: { delay?: number; duration?: number; y?: number }
) {
  const { delay = 0, duration = 1, y = 40 } = options ?? {};

  return gsap.from(target, {
    opacity: 0,
    y,
    duration,
    delay,
    ease: "power3.out",
  });
}

/**
 * Creates a GSAP stagger animation for a list of child elements.
 */
export function staggerChildren(
  parent: HTMLElement,
  options?: { stagger?: number; duration?: number; y?: number }
) {
  const { stagger = 0.1, duration = 0.8, y = 30 } = options ?? {};

  return gsap.from(parent.children, {
    opacity: 0,
    y,
    duration,
    stagger,
    ease: "power3.out",
  });
}

/**
 * Parallax scroll effect — moves the target at a reduced scroll rate.
 */
export function parallaxScroll(target: HTMLElement, speed: number = 0.5) {
  gsap.registerPlugin(ScrollTrigger);
  return gsap.to(target, {
    y: () => speed * 100,
    ease: "none",
    scrollTrigger: {
      trigger: target,
      start: "top bottom",
      end: "bottom top",
      scrub: true,
    },
  });
}
