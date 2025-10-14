// import { animate, hover } from "motion";
// import { Motion } from "solid-motionone";
import LinkIcons from "~/components/About/ContractLinks";
import ContactForm from "~/components/card/FieldCard";
import Footer from "~/components/Footer";
export default function About() {
  // hover("a", (element) => {
  //   const animation = animate(element,
  //     { scale: 1 },
  //     {}
  //   )
  // })
  return (
    <>
      <main class="text-center mx-auto h-[900px] text-gray-700 p-4">
        <h1 class="max-6-xs text-2xl md:text-5xl text-emerald-600 font-bold textfont mb-5 uppercase mt-15">
          Let's Build Connection
        </h1>
        <div class="w-full md:h-[700px] sm:h-[800px] bg-gray-700 md:gap-5 rounded-2xl flex flex-col sm:flex-row justify-center items-center">
          {/* Contract Links */}
          <div class="bg-white min-w-[300px] max-w-[500px] flex-1 flex flex-col my-5 mx-5 p-5 rounded-sm items-center">
            <h1 class="pb-4 md:py-10 text-lg font-semibold">Contact Links</h1>
            <LinkIcons />
          </div>

          {/* Divider */}
          <div class="hidden sm:flex w-[10px] items-center justify-center bg-amber-600 h-[200px] rounded-2xl"></div>

          {/* Contact Form */}
          <div class="bg-white flex-1 min-w-[300px] max-w-[500px] mx-5 flex flex-col my-5 p-3 md:p-5 rounded-sm items-center justify-center">
            <h1 class="pb-4 text-lg font-semibold">Contact Form</h1>
            <ContactForm />
          </div>
        </div>
        <img src="/emoji.svg" alt="emoji" class="w-12 md:w-20 h-12 sm:h-20 items-center mx-auto mt-5 pointer-events-none" />
      </main>

    </>
  );
}