import PromoBar from "@/components/PromoBar";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Formations from "@/components/Formations";
import ThreeColumns from "@/components/ThreeColumns";
import PromoBanner from "@/components/PromoBanner";
import Instagram from "@/components/Instagram";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <PromoBar />
      <Header />
      <Hero />
      <Formations />
      <ThreeColumns />
      <PromoBanner />
      <Instagram />
      <Footer />
    </main>
  );
}
