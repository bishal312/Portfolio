import { animate } from "motion";
import { createSignal } from "solid-js";

export default function LinkIcons() {

  const links = [
    { href: "https://github.com/bishal312", alt: "github", rel: "noopener noreferrer", src: "/icons/github.svg" },
    { href: "https://www.instagram.com/bishal.js", alt: "instagram", rel: "noopener noreferrer", src: "/icons/instagram.svg" },
    { href: "https://www.facebook.com/swami.teslaa", alt: "facebook", rel: "noopener noreferrer", src: "/icons/facebook.svg" },
  ]
  const handleEnter = (el: HTMLElement) => {
    animate(el, { scale: 1.2 }, { duration: 0.3, ease: "easeOut" });
  };

  const handleLeave = (el: HTMLElement) => {
    animate(
      el,
      { scale: [1.1, 0.8, 1] },
      {
        duration: 0.4,
        ease: "easeInOut"
      }
    );
  };

  return (
    <div class="flex md:pb-4 gap-4 justify-center items-center">
      {links.map((link) => (
        <div
          onMouseEnter={(e) => handleEnter(e.currentTarget)}
          onMouseLeave={(e) => handleLeave(e.currentTarget)}
          class="inline-block cursor-pointer"
        >
          <a target="_blank" href={link.href} rel={link.rel}>
            <img src={link.src} alt={link.alt} class="w-12 h-12" />
          </a>
        </div>
      ))}
    </div>
  );
}
