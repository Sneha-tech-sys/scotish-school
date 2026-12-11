import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const useGsapHook = ( deps = [] ) => {
  const sectionRef = useRef(null);
  // const hasRun = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    // Prevent double execution in React 18 StrictMode
    // if (hasRun.current) return;
    // hasRun.current = true;

    const timer = setTimeout(() => {
      let ctx = gsap.context(() => {
        const fadeUp = el.querySelectorAll(".fade-up");
        const underlineElements = el.querySelectorAll(".animate-underline");
        const slideUp = el.querySelectorAll(".slideUp");
        const moveUp = el.querySelectorAll(".elementMove");
        const floatInRight = el.querySelectorAll(".float-in-right");
        const waterFills = el.querySelectorAll(".fill-water");

        // 🔥 FADE UP
        if (fadeUp.length > 0) {
          gsap.fromTo(
            fadeUp,
            { y: 40, opacity: 0 },
            {
              opacity: 1,
              y: 0,
              duration: 0.9,
              stagger: 0.3,
              ease: "power3.out",
              scrollTrigger: {
                trigger: el,
                start: "top 60%",
              },
            }
          );
        }

        if (underlineElements.length > 0) {
          gsap.fromTo(
            underlineElements,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.3,
              ease: "power2.out",
              scrollTrigger: {
                trigger: el,
                start: "top 65%",
              },
            }
          );
        }

        if (slideUp.length > 0) {
          gsap.fromTo(
            slideUp,
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              stagger: 0.15,
              ease: "power2.out",
              scrollTrigger: {
                trigger: el,
                start: "top 80%",
              },
            }
          );
        }

        if (moveUp.length > 0) {
          gsap.fromTo(
            moveUp,
            { y: -120 },
            {
              y: 50,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top 50%",
                end: "bottom 50%",
                scrub: 1,
              },
            }
          );
        }

        if (floatInRight.length > 0) {
          gsap.fromTo(
            floatInRight,
            { x: 150, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 1,
              stagger: 0.2,
              ease: "back.out(1.2)",
            }
          );
        }

        if (waterFills.length > 0) {
          gsap.fromTo(
            waterFills,
            { clipPath: "inset(100% 0% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.2,
              ease: "power2.inOut",
              scrollTrigger: {
                trigger: el,
                start: "top 75%",
              },
            }
          );
        }

        setTimeout(() => {
          ScrollTrigger.refresh();
        }, 100);
      }, el);

      return () => ctx.revert();
    }, 80); 

    return () => clearTimeout(timer);
  }, deps);

  return sectionRef;
};

export default useGsapHook;