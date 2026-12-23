
"use client";

import { useEffect, useRef } from "react";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const label = labelRef.current;

    if (!cursor || !label) return;

    const canUseCustomCursor = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    if (!canUseCustomCursor) return;

    document.documentElement.classList.add("pixel-cursor-enabled");

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      cursor.style.setProperty("--cursor-x", `${event.clientX}px`);
      cursor.style.setProperty("--cursor-y", `${event.clientY}px`);
      cursor.classList.add("is-visible");

      const target = event.target;
      const interactive =
        target instanceof Element
          ? target.closest("a, button, [role='button'], [data-cursor]")
          : null;

      cursor.classList.toggle("is-hovering", Boolean(interactive));

      const cursorLabel =
        interactive?.getAttribute("data-cursor") ||
        (interactive?.tagName.toLowerCase() === "a"
          ? "VIEW"
          : interactive?.tagName.toLowerCase() === "button"
            ? "GO"
            : "");

      label.textContent = cursorLabel;
    };

    const handlePointerDown = () => {
      cursor.classList.add("is-pressed");
    };

    const handlePointerUp = () => {
      cursor.classList.remove("is-pressed");
    };

    const handlePointerLeave = () => {
      cursor.classList.remove("is-visible", "is-hovering", "is-pressed");
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("blur", handlePointerLeave);
    document.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      document.documentElement.classList.remove("pixel-cursor-enabled");

      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("blur", handlePointerLeave);
      document.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return (
    <div ref={cursorRef} className="pixel-cursor" aria-hidden="true">
      <span className="pixel-cursor__ring" />
      <span className="pixel-cursor__dot" />
      <span ref={labelRef} className="pixel-cursor__label" />
    </div>
  );
}
