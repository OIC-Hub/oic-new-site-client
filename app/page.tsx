import OurServices from "@/components/OurServices";
import Slide from "@/components/Slide";
import Testimonies from "@/components/Testimonies";

export default function Home() {
  return (
    <>
      <Slide />
      <div>
        <OurServices />
      </div>
      <Testimonies />
    </>
  );
}
