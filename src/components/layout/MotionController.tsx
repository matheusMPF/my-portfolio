"use client";

import { useEffect } from "react";

/**
 * Único client component de animação:
 * - revela `[data-reveal]` ao entrar na viewport (Intersection Observer);
 * - inclina levemente `[data-tilt]` conforme o ponteiro dentro de `[data-tilt-area]`
 *   (só com mouse/trackpad e sem movimento reduzido).
 * Sem JavaScript, todo o conteúdo continua visível.
 */
export function MotionController() {
  useEffect(() => {
    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");
    let observer: IntersectionObserver | undefined;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            observer?.unobserve(entry.target);
          });
        },
        { rootMargin: "0px 0px -10% 0px", threshold: 0.12 },
      );
      elements.forEach((element) => observer?.observe(element));
    }

    const area = document.querySelector<HTMLElement>("[data-tilt-area]");
    const finePointer = matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    let frame = 0;

    function setTilt(x: number, y: number) {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        area?.style.setProperty("--tilt-x", x.toFixed(3));
        area?.style.setProperty("--tilt-y", y.toFixed(3));
      });
    }

    function onPointerMove(event: PointerEvent) {
      if (!area) return;
      const rect = area.getBoundingClientRect();
      setTilt(
        (event.clientX - rect.left) / rect.width - 0.5,
        (event.clientY - rect.top) / rect.height - 0.5,
      );
    }

    function onPointerLeave() {
      setTilt(0, 0);
    }

    const enableTilt = area && finePointer && !reduceMotion;

    if (enableTilt) {
      area.addEventListener("pointermove", onPointerMove);
      area.addEventListener("pointerleave", onPointerLeave);
    }

    return () => {
      observer?.disconnect();
      cancelAnimationFrame(frame);
      if (enableTilt) {
        area.removeEventListener("pointermove", onPointerMove);
        area.removeEventListener("pointerleave", onPointerLeave);
      }
    };
  }, []);

  return null;
}
