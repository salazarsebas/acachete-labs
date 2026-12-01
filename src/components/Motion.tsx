"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

/**
 * Wires the page's motion from data attributes, so the markup stays server-rendered:
 *   data-scene="id"   section that sets the particle scene while it crosses mid-screen
 *   data-words        children words brighten as the section scrolls (scrubbed)
 *   data-rise         lines slide up from a mask when they enter
 *   data-fade         fades up when it enters
 *   data-count="n"    counts up to n when it enters
 */
export default function Motion() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.registerPlugin(ScrollTrigger);

    const scenes = gsap.utils.toArray<HTMLElement>("[data-scene]");
    const sceneTriggers = scenes.map((el) =>
      ScrollTrigger.create({
        trigger: el,
        start: "top 55%",
        end: "bottom 45%",
        onToggle: (self) => {
          if (self.isActive) window.dispatchEvent(new CustomEvent("lab:scene", { detail: el.dataset.scene }));
        },
      }),
    );

    if (reduced) {
      document.documentElement.classList.add("motion-off");
      return () => sceneTriggers.forEach((t) => t.kill());
    }

    const lenis = new Lenis({ lerp: 0.085, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
      a.addEventListener("click", (e) => {
        const id = a.getAttribute("href");
        if (!id || id === "#") return;
        const el = document.querySelector(id);
        if (!el) return;
        e.preventDefault();
        lenis.scrollTo(el as HTMLElement, { offset: 0, duration: 1.6 });
      });
    });

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-words]").forEach((block) => {
        const words = block.querySelectorAll("[data-word]");
        gsap.fromTo(
          words,
          { opacity: 0.14 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: "none",
            scrollTrigger: { trigger: block.closest("section"), start: "top top", end: "bottom bottom", scrub: 0.6 },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-rise]").forEach((el) => {
        gsap.from(el, {
          yPercent: 105,
          duration: 1.4,
          ease: "expo.out",
          scrollTrigger: { trigger: el.parentElement, start: "top 85%" },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-fade]").forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 24,
          duration: 1.2,
          delay: Number(el.dataset.fade || 0),
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const n = Number(el.dataset.count);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: n,
          duration: 2.2,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
          onUpdate: () => {
            el.textContent = Math.round(obj.v).toLocaleString("en-US");
          },
        });
      });

      gsap.from("[data-hero]", { opacity: 0, y: 16, duration: 1.6, ease: "power3.out", stagger: 0.12, delay: 0.5 });
    });

    return () => {
      ctx.revert();
      sceneTriggers.forEach((t) => t.kill());
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  return null;
}
