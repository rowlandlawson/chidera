import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const heroAnimations = {
  init: (heroRef: React.RefObject<HTMLDivElement>) => {
    const tl = gsap.timeline();
    
    // Background parallax
    gsap.to(heroRef.current, {
      backgroundPosition: '50% 100%',
      ease: 'none',
      scrollTrigger: {
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });

    // Corner frames reveal
    const corners = gsap.utils.toArray('.corner-frame');
    tl.from(corners, {
      scale: 0,
      rotation: -90,
      duration: 0.8,
      stagger: 0.2,
      ease: 'back.out(1.7)',
    });

    // Text animation
    tl.from('.hero-title', {
      y: 100,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
    }, '-=0.5');

    tl.from('.hero-subtitle', {
      y: 50,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
    }, '-=0.3');

    // Button animations
    tl.from('.hero-cta', {
      scale: 0.8,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: 'back.out(1.7)',
    }, '-=0.2');

    // Scroll indicator
    gsap.to('.scroll-indicator', {
      y: 10,
      repeat: -1,
      yoyo: true,
      duration: 1,
      ease: 'power1.inOut',
    });

    // Exit animation on scroll
    gsap.to(heroRef.current, {
      opacity: 0,
      scale: 0.95,
      duration: 0.8,
      ease: 'power2.in',
      scrollTrigger: {
        trigger: heroRef.current,
        start: 'top+=50% top',
        end: 'bottom top',
        scrub: true,
      },
    });
  },
};

export const counterAnimation = (element: HTMLElement, targetValue: string) => {
  const isPercentage = targetValue.includes('%');
  const isCurrency = targetValue.includes('$');
  const numericValue = parseFloat(targetValue.replace(/[^0-9.]/g, ''));
  
  gsap.fromTo(element,
    { textContent: '0' },
    {
      textContent: targetValue,
      duration: 2,
      ease: 'power2.out',
      snap: { textContent: 1 },
      scrollTrigger: {
        trigger: element,
        start: 'top 80%',
        toggleActions: 'play none none reverse',
      },
    }
  );
};

export const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1 },
};
