import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
// Pinned sections must survive late layout changes (fonts, lazy sections).
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger };
