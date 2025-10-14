import FrontEndStack from "~/components/FrontEndStack";
import Hero3D2 from "~/components/HeroModel2";
import BackEndStack from "~/components/BackEndStack";
import Footer from "~/components/Footer";
import GooeyImage from "~/components/HoverEffect/GooeyImage";

export default function Home() {
  return (
    <>
      <main class="w-full mb-5 overflow-x-hidden flex flex-col md:flex-row gap-5 md:gap-10 justify-center items-center p-5">

        {/* Left Column */}
        <div class="w-full max-w-[500px] sm:max-w-[450px] md:max-w-[500px] h-auto md:h-[650px] mt-10 md:mt-20 p-3 md:p-2 flex flex-col items-center md:items-start">
          <GooeyImage image1="/king.jpg" image2="/bsal2.jpg" />
          <h1 class="text-white textfont pt-5 text-3xl sm:text-4xl md:text-5xl font-bold text-center md:text-left">
            Bishal Kunwar Magar
          </h1>
          <p class="textfont font-light text-sm sm:text-base md:text-lg mt-4 text-center md:text-left">
            I am a web developer from Nepal with <span class="text-base sm:text-lg font-semibold">1.5</span> year of experience
            <span class="md:text-2xl sm:text-xl text-lg font-bold text-red-600"> in front-end development. </span>
            I have also learned back-end development using Express and am currently pursuing a
            <span class="text-base sm:text-lg font-semibold"> Bachelor’s in Computer Application.</span>
            I love exploring new web technologies and expanding my skills. In addition to coding, I also enjoy producing beats.
          </p>
        </div>

        {/* Right Column */}
        <div class="w-full max-w-[500px] sm:max-w-[450px] md:max-w-[500px] min-w-[300px] h-[650px] mt-10 md:mt-20 relative overflow-hidden border-2 border-white rounded-lg flex flex-col justify-center items-center">
          <Hero3D2 />
          <h1 class="text-2xl sm:text-3xl md:text-4xl font-bold w-full bottom-20 flex justify-center absolute z-50 text-center">
            Libra Angel
          </h1>
          <p class="text-sm sm:text-base md:text-lg font-light w-full bottom-10 flex justify-center absolute z-40 textfont text-center">
            By Sebastian Sosnowski
          </p>
        </div>

      </main>

      <FrontEndStack />
      <BackEndStack />
      <Footer />
    </>
  );
}
