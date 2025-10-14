import FStackIcons from "./FStackIcons";

export default function FrontEndStack() {
  return (
    <section class="w-full bg-emerald-600 p-10 gap-5">
      <div class="w-full gap-5">
        <p class="textfont text-2xl text-center">I have learned these front-end Techstack</p>
        <h1 class="text-center textfont text-4xl font-bold "> Front-end Development</h1>
        <div class="overflow-hidden w-full bg-transparent">
          <FStackIcons />
        </div>
      </div>
    </section>
  );
}