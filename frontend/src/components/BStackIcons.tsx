import { animate, stagger } from "motion";
import { onMount, createSignal, Show } from "solid-js";
import { Portal } from "solid-js/web";

export default function BStackIcons() {
  const [tooltip, setTooltip] = createSignal<{ name: string; x: number; y: number } | null>(null);

  onMount(() => {
    const icons = document.querySelectorAll(".stack-icon");
    animate(
      icons,
      { transform: ["translateX(100px)", "translateY(0)"], opacity: [0, 1] },
      { duration: 0.6, delay: stagger(0.2), ease: "easeOut" }
    );
  });

  const handleMouseEnter = (name: string, event: MouseEvent) => {
    const { clientX, clientY } = event;
    setTooltip({ name, x: clientX, y: clientY });
  };

  const handleMouseLeave = () => setTooltip(null);

  const handleMouseMove = (event: MouseEvent) => {
    if (tooltip()) {
      setTooltip((prev) => prev && { ...prev, x: event.clientX, y: event.clientY });
    };
  };

  const icons = [
    { src: "/icons/nodejs.svg", name: "NODEJS" },
    { src: "/icons/expressjs.svg", name: "EXPRESSJS" },
    { src: "/icons/mongodb.svg", name: "MONGO-DB" },
  ];

  return (
    <div class="flex flex-wrap gap-6 p-5 justify-center items-center" onMouseMove={handleMouseMove}>
      {icons.map((icon) => (
        <img src={icon.src}
          class="stack-icon w-12 h-12 cursor-pointer transition-transform hover:scale-110"
          onMouseEnter={(e) => handleMouseEnter(icon.name, e)}
          onMouseLeave={handleMouseLeave} />
      ))}

      <Portal>
        <Show when={tooltip()}>
          <div class="fixed bg-black text-white text-sm px-3 py-1 rounded-lg shadow-lg pointer-events-none transition-opacity duration-200"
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