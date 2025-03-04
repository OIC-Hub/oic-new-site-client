import AboutUs from "@/components/AboutUs";
import OurServices from "@/components/OurServices";
import Slide from "@/components/Slide";
import Testimonies from "@/components/Testimonies";

export default function Home() {
  return (
    <>
      <Slide />
      <AboutUs />
      <div className="mb-10">
        <OurServices />
      </div>

      <div >
        <Testimonies />
      </div>
    </>
  );
}
