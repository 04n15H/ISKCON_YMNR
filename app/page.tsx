import Image from "next/image";
import Carousel from "./components/carousel/Carousel";

export default function Home() {
  return (

    <div className="h-500 bg-linear-to-b from-[#FBE3B5] to-[#FFF8EA]">
      <Carousel />
    </div>
  );
}
