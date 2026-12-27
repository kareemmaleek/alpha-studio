import Hero from "@/components/Hero";
import SelectedWorks from "@/components/SelectedWorks";
import TheStudio from "@/components/TheStudio";
import Services from "@/components/Services";
import CreativeProcess from "@/components/CreativeProcess";
import Inquiries from "@/components/Inquiries";
import Footer from "@/components/Footer";
import HamburgerMenu from "@/components/HamburgerMenu";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <div>
      <HamburgerMenu />
      <Navbar />

      <Hero />
      <SelectedWorks />
      <TheStudio />
      <Services />
      <CreativeProcess />
      <Inquiries />

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
