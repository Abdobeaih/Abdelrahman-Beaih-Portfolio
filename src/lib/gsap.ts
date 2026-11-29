import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Counters and reveals should feel snappy
gsap.defaults({ ease: 'power3.out' });

export { gsap, ScrollTrigger };
