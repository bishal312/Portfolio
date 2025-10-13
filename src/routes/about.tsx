import { animate, hover } from "motion";
import { Motion } from "solid-motionone";
import LinkIcons from "~/components/About/ContractLinks";
export default function About() {
  hover("a", (element) => {
    const animation = animate(element,
      { scale: 1 },
      {}
    )
  })
  return (
    <main class="text-center mx-auto text-gray-700 p-4">
      <h1 class="max-6-xs text-6xl text-emerald-600 font-thin uppercase mt-15">Let's Build Connection</h1>
      <div class="w-full bg-gray-700 gap-5 rounded-2xl flex flex-2 justify-center items-center">
        <div class="bg-white w-1/3 flex flex-col my-5 p-5 rounded-sm items-center justify-center">
          <h1 class="pb-4">Contract links</h1>
          <LinkIcons />
        </div>
        <div class="w-[10px] flex items-center justify-center bg-amber-700 h-[100px] rounded-2xl "></div>
        <div class="bg-white w-1/3 flex flex-col my-5 p-5 rounded-sm items-center justify-center">
          <h1 class="pb-4">Contract links</h1>
          <LinkIcons />
        </div>
      </div>
    </main>
  );
}