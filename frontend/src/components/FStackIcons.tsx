import { animate, easeOut, stagger } from "motion";
import { onMount, createSignal, Show } from "solid-js";
import { Portal } from "solid-js/web";

export default function FStackIcons() {
  const [tooltip, setTooltip] = createSignal<{ name: string; x: number; y: number } | null>(null);

  onMount(() => {
    const icons = document.querySelectorAll(".stack-icon");
    animate(
      icons,
      { transform: ["translateX(100px)", "translateX(0)"], opacity: [0, 1] },
      { duration: 0.6, delay: stagger(0.2), ease: "easeOut" }
    );
  });

  const handleMouseEnter = (name: string, event: MouseEvent) => {
    const { clientX, clientY } = event;
    setTooltip({ name, x: clientX, y: clientY });
  };

  const handleMouseLeave = () => {
    setTooltip(null);
  };

  const handleMouseMove = (event: MouseEvent) => {
    if (tooltip()) {
      setTooltip((prev) => prev && { ...prev, x: event.clientX, y: event.clientY });
    };
  };

  const icons = [
    { src: "/icons/html.svg", name: "HTML" },
    { src: "/icons/css.svg", name: "CSS" },
    { src: "/icons/js.svg", name: "JAVASCRIPT" },
    { src: "/icons/react.svg", name: "REACT" },
    { src: "/icons/tailwindcss.svg", name: "TAILWINDCSS" },
    { src: "/icons/github.svg", name: "GITHUB" },
  ];

  return (
    <div class="flex gap-6 p-5 flex-wrap justify-center m-auto items-center"
      onMouseMove={handleMouseMove}>
      {icons.map((icon) => (
        <img src={icon.src}
          alt={icon.name}
          class="stack-icon w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 cursor-pointer transition-transform hover:scale-110"
          onMouseEnter={(e) => handleMouseEnter(icon.name, e)}
          onmouseleave={handleMouseLeave} />
      ))}

      <Portal>
        <Show when={tooltip()}>
          <div class="fixed bg-black text-white text-sm px-3 py-1 w-auto rounded-lg shadow-lg pointer z-10"
            style={{
              top: `${tooltip()!.y + 15}px`,
              left: `${tooltip()!.x + 15}px`,
            }}>
            {tooltip()!.name}
          </div>
        </Show>
      </Portal>
    </div>
  );
}