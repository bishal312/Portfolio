import { useLocation } from "@solidjs/router";

export default function Nav() {
  const location = useLocation();
  const active = (path: string) =>
    path === location.pathname ? "after:scale-x-100" : "hover:after:scale-x-100";

  return (
    <nav class="bg-black fixed z-99 py-2 w-full flex justify-center">
      <div class="items-center align-middle">
        <ul class="container flex items-center p-3 text-gray-200">
          <li
            class={`relative pb-1 mx-1.5 sm:mx-6
              after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full
              after:h-[2px] after:bg-red-600
              after:transform after:origin-center
              after:scale-x-0 after:transition-transform after:duration-500 after:ease-in-out
              ${active("/")}
            `}
          >
            <a href="/" class="inline-block">Home</a>
          </li>

          <li
            class={`relative pb-1 mx-1.5 sm:mx-6
              after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full
              after:h-[2px] after:bg-red-600
              after:transform after:origin-center
              after:scale-x-0 after:transition-transform after:duration-500 after:ease-in-out
              ${active("/about")}
            `}
          >
            <a href="/about" class="inline-block">About</a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
