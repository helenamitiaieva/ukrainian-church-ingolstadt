"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScrollAnimation() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    if (!("IntersectionObserver" in window)) return;

    const selector = `
  h1,
  h2,
  h3,
  h4,
  h5,
  h6,
  p,
  ul,
  ol,
  img,
  svg,
  blockquote,
  figure,
  button,
  a,
  .swiper,
  [class*="_card__"],
  [data-scroll-reveal]
`;

    const elements = document.querySelectorAll(selector);

    const animated = new Set<Element>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("scroll-visible");
          } else {
            entry.target.classList.remove("scroll-visible");
          }
        });
      },
      {
        threshold: 0,
        rootMargin: "0px",
      },
    );

    elements.forEach((element) => {
      if (!element.closest("main")) return;

      if (
        element.closest("header, footer, [role='dialog'], [data-no-animation]")
      )
        return;

      if (element.parentElement?.closest(selector)) return;

      element.classList.add("scroll-reveal");
      animated.add(element);
      observer.observe(element);
    });

    return () => {
      observer.disconnect();

      animated.forEach((element) => {
        element.classList.remove("scroll-reveal", "scroll-visible");
      });
    };
  }, [pathname]);

  return null;
}
