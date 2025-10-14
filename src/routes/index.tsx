import FrontEndStack from "~/components/FrontEndStack";
import Hero3D2 from "~/components/HeroModel2";
import BackEndStack from "~/components/BackEndStack";
import Footer from "~/components/Footer";
import GooeyImage from "~/components/HoverEffect/GooeyImage";

export default function Home() {
  return (
    <>
      <main class="w-full mb-5 flex flex-col md:flex-row gap-1 md:gap-10 justify-center items-center p-5">
        <div class="w-[500px] h-[650px] mt-20 p-5 md:p-2">
          <GooeyImage image1="/king.jpg" image2="/bsal2.jpg" />
          <h1 class="text-white textfont pt-5 text-5xl font-bold">Bishal Kunwar Magar</h1>
          <p class="textfont font-light">I am a web developer from Nepal with <span class="text-xl font-semibold">1.5</span> year of experience <span class="md:text-7xl text-4xl font-bold text-red-600">in front-end development.</span> I have also learned back-end development using Express and am currently pursuing a <span class="text-xl font-semibold">Bachelor’s in Computer Application.</span> I love exploring new web technologies and expanding my skills. In addition to coding, I also enjoy producing beats.</p>
        </div>
        <div class="border-2 border-white rounded-lg md:w-[500px] w-[430px] min-w-[330px] h-[650px] mt-20 relative overflow-hidden">
          <Hero3D2 />
          <h1 class="text-2xl font-bold w-full bottom-20 flex justify-center absolute z-50">Libra Angel</h1>
          <p class="text-sm font-light w-full bottom-10 flex justify-center absolute z-40 textfont">By Sebastian Sosnowski</p>
        </div>

      </main>
      <FrontEndStack />
      <BackEndStack />
      <Footer />
    </>
  );
}
