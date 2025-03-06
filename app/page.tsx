import AboutUs from "@/components/AboutUs";
import Activities from "@/components/Activities";
import OurServices from "@/components/OurServices";
import Slide from "@/components/Slide";
import Testimonies from "@/components/Testimonies";
import Tools from "@/components/Tools";

export default function Home() {
  return (
    <>
      <Slide />
      <AboutUs />
      <div className="mb-10">
        <OurServices />
      </div>
      <Testimonies />
      <Activities />
      <Tools />
    </>
  );
}
