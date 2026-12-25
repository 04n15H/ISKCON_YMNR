import Image from "next/image";
import Carousel from "./components/carousel/Carousel";
import TempleInfoSection from "./components/home/TempleInfoSection";
import Founderacarya from "./components/home/FounderAcarya";


export default function Home() {
  return (

    <div className="pb-50 bg-linear-to-b from-[#f9d48f] to-[#ffffff]">
      <Carousel />
      <TempleInfoSection/>
      <Founderacarya/>
    </div>
  );
}
