"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

type Gsap = typeof import("gsap").gsap;
type GsapContext = { revert: () => void };

function revealElement(gsap: Gsap, element: HTMLElement) {
  const type = element.dataset.motion || "fade-up";
  const delay = Number(element.dataset.motionDelay || 0);
  const distance = window.innerWidth < 640 ? 34 : 56;
  const from: Record<string, unknown> = { opacity: 0, willChange: "transform, opacity" };
  const to: Record<string, unknown> = {
    opacity: 1,
    duration: 0.9,
    delay,
    ease: "power3.out",
    scrollTrigger: { trigger: element, start: "top 88%", once: true },
    onComplete: () => gsap.set(element, { clearProps: "willChange" }),
  };

  if (type === "fade-up") {
    from.y = distance;
    to.y = 0;
  } else if (type === "slide-left") {
    from.x = -distance;
    from.y = 12;
    to.x = 0;
    to.y = 0;
  } else if (type === "slide-right") {
    from.x = distance;
    from.y = 12;
    to.x = 0;
    to.y = 0;
  } else if (type === "scale") {
    from.scale = 0.93;
    from.y = 24;
    to.scale = 1;
    to.y = 0;
    to.duration = 1.05;
  } else if (type === "clip") {
    from.clipPath = "inset(0 0 100% 0)";
    from.y = 30;
    to.clipPath = "inset(0 0 0% 0)";
    to.y = 0;
    to.duration = 1.1;
  }

  gsap.fromTo(element, from, to);
}

function registerCoreMotion(gsap: Gsap) {
  gsap.utils.toArray<HTMLElement>("[data-hero-mask]").forEach((line, index) => {
    gsap.fromTo(
      line,
      { yPercent: 118, opacity: 0, rotate: 1.5, transformOrigin: "left bottom" },
      { yPercent: 0, opacity: 1, rotate: 0, duration: 1.15, delay: 0.12 + index * 0.12, ease: "power4.out" },
    );
  });

  gsap.utils.toArray<HTMLElement>("[data-hero-fade]").forEach((element, index) => {
    gsap.fromTo(
      element,
      { y: 26, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.85, delay: 0.5 + index * 0.1, ease: "power3.out" },
    );
  });

  gsap.utils.toArray<HTMLElement>("[data-hero-visual]").forEach((element) => {
    gsap.fromTo(
      element,
      { x: window.innerWidth < 1024 ? 0 : 72, y: 34, scale: 0.94, opacity: 0, rotate: window.innerWidth < 1024 ? 0 : 1.2 },
      { x: 0, y: 0, scale: 1, opacity: 1, rotate: 0, duration: 1.25, delay: 0.35, ease: "power4.out" },
    );
  });

  gsap.utils.toArray<HTMLElement>("[data-motion-mask]").forEach((mask) => {
    const lines = mask.querySelectorAll<HTMLElement>("[data-motion-mask-content]");
    gsap.fromTo(
      lines,
      { yPercent: 118, opacity: 0, rotate: 1.2, transformOrigin: "left bottom" },
      {
        yPercent: 0,
        opacity: 1,
        rotate: 0,
        duration: 1,
        stagger: 0.12,
        ease: "power4.out",
        scrollTrigger: { trigger: mask, start: "top 86%", once: true },
      },
    );
  });

  gsap.utils.toArray<HTMLElement>("[data-motion]").forEach((element) => revealElement(gsap, element));

  gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
    gsap.fromTo(
      element,
      { y: 48, opacity: 0, scale: 0.99, willChange: "transform, opacity" },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.95,
        ease: "power3.out",
        scrollTrigger: { trigger: element, start: "top 88%", once: true },
        onComplete: () => gsap.set(element, { clearProps: "willChange" }),
      },
    );
  });

  gsap.utils.toArray<HTMLElement>("[data-reveal-group]").forEach((group) => {
    const children = Array.from(group.children);
    gsap.fromTo(
      children,
      { y: 52, opacity: 0, scale: 0.975, willChange: "transform, opacity" },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: group, start: "top 86%", once: true },
        onComplete: () => gsap.set(children, { clearProps: "willChange" }),
      },
    );
  });

  gsap.utils.toArray<HTMLElement>("[data-motion-group]").forEach((group) => {
    const children = Array.from(group.querySelectorAll<HTMLElement>("[data-motion-child]"));
    gsap.fromTo(
      children,
      { y: 44, opacity: 0, scale: 0.98 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: group, start: "top 86%", once: true },
      },
    );
  });

  gsap.utils.toArray<HTMLElement>("[data-section-line]").forEach((line) => {
    gsap.fromTo(
      line,
      { scaleX: 0, transformOrigin: "left center" },
      {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { trigger: line, start: "top 96%", end: "top 62%", scrub: 0.7 },
      },
    );
  });
}

function registerNarrativeMotion(gsap: Gsap) {
  gsap.utils.toArray<HTMLElement>('[data-story="connection"]').forEach((story) => {
    const sources = story.querySelectorAll("[data-connection-source]");
    const core = story.querySelector("[data-connection-core]");
    const links = story.querySelectorAll("[data-connection-link]");
    const output = story.querySelector("[data-connection-output]");
    const timeline = gsap.timeline({
      scrollTrigger: { trigger: story, start: "top 84%", end: "bottom 46%", scrub: 0.75 },
    });
    timeline
      .fromTo(sources, { y: 46, opacity: 0, scale: 0.88 }, { y: 0, opacity: 1, scale: 1, stagger: 0.1, duration: 0.35 })
      .fromTo(core, { scale: 0.55, opacity: 0, rotate: -12 }, { scale: 1, opacity: 1, rotate: 0, duration: 0.3 }, "<0.15")
      .fromTo(links, { scaleX: 0, transformOrigin: "left center" }, { scaleX: 1, duration: 0.3 }, "<")
      .fromTo(output, { x: 58, opacity: 0, clipPath: "inset(0 0 0 100%)" }, { x: 0, opacity: 1, clipPath: "inset(0 0 0 0%)", duration: 0.4 }, "<0.12");
  });

  gsap.utils.toArray<HTMLElement>('[data-story="risk"]').forEach((story) => {
    const cards = story.querySelectorAll("[data-risk-card]");
    const progress = story.querySelector("[data-risk-progress]");
    const indicators = story.querySelectorAll("[data-risk-indicator]");
    const timeline = gsap.timeline({
      scrollTrigger: { trigger: story, start: "top 84%", end: "bottom 38%", scrub: 0.8 },
    });
    timeline
      .fromTo(cards, { y: 68, opacity: 0, rotateX: 10, transformOrigin: "center bottom" }, { y: 0, opacity: 1, rotateX: 0, stagger: 0.16, duration: 0.5 })
      .fromTo(progress, { scaleX: 0, transformOrigin: "left center" }, { scaleX: 1, duration: 0.85 }, "<")
      .fromTo(indicators, { scale: 0 }, { scale: 1, stagger: 0.16, duration: 0.22 }, "<0.08");
  });

  gsap.utils.toArray<HTMLElement>('[data-story="process"]').forEach((story) => {
    const steps = story.querySelectorAll("[data-process-step]");
    const line = story.querySelector<SVGPathElement>("[data-process-line]");
    const timeline = gsap.timeline({
      scrollTrigger: { trigger: story, start: "top 82%", end: "bottom 40%", scrub: 0.75 },
    });
    if (line) {
      const length = line.getTotalLength();
      gsap.set(line, { strokeDasharray: length, strokeDashoffset: length });
      timeline.to(line, { strokeDashoffset: 0, duration: 0.9 }, 0);
    }
    timeline.fromTo(steps, { y: 48, opacity: 0, scale: 0.9 }, { y: 0, opacity: 1, scale: 1, stagger: 0.13, duration: 0.42 }, 0.08);
  });

  gsap.utils.toArray<HTMLElement>('[data-story="integration"]').forEach((story) => {
    const sources = story.querySelectorAll("[data-integration-source]");
    const core = story.querySelector("[data-integration-core]");
    const output = story.querySelector("[data-integration-output]");
    const timeline = gsap.timeline({
      scrollTrigger: { trigger: story, start: "top 84%", end: "bottom 44%", scrub: 0.75 },
    });
    timeline
      .fromTo(sources, { x: -42, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.12, duration: 0.4 })
      .fromTo(core, { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3 }, "<0.15")
      .fromTo(output, { x: 48, opacity: 0 }, { x: 0, opacity: 1, duration: 0.4 }, "<0.1");
  });

  gsap.utils.toArray<HTMLElement>('[data-story="workflow"]').forEach((story) => {
    const steps = story.querySelectorAll("[data-workflow-step]");
    const line = story.querySelector("[data-workflow-line]");
    const timeline = gsap.timeline({
      scrollTrigger: { trigger: story, start: "top 82%", end: "bottom 42%", scrub: 0.75 },
    });
    timeline
      .fromTo(line, { scaleY: 0, transformOrigin: "top center" }, { scaleY: 1, duration: 0.85 }, 0)
      .fromTo(steps, { x: -42, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.16, duration: 0.42 }, 0.06);
  });
}

function registerParallax(gsap: Gsap) {
  const media = gsap.matchMedia();
  media.add("(min-width: 768px)", () => {
    gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((element) => {
      const distance = Number(element.dataset.parallax || 6);
      gsap.fromTo(
        element,
        { yPercent: -distance, willChange: "transform" },
        {
          yPercent: distance,
          ease: "none",
          scrollTrigger: { trigger: element.parentElement, start: "top bottom", end: "bottom top", scrub: 0.8 },
        },
      );
    });
  });
}

export function MotionController() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let context: GsapContext | undefined;

    const initialise = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      context = gsap.context(() => {
        registerCoreMotion(gsap);
        registerNarrativeMotion(gsap);
        registerParallax(gsap);
      }, document.body);

      document.fonts.ready.then(() => {
        if (!cancelled) ScrollTrigger.refresh();
      });
    };

    initialise();
    return () => {
      cancelled = true;
      context?.revert();
    };
  }, [pathname]);

  return null;
}
