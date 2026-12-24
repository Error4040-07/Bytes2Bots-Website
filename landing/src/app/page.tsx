import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Contact } from "@/sections/Contact";
import { Format } from "@/sections/Format";
import { Hero } from "@/sections/Hero";
import { RegisterCta } from "@/sections/RegisterCta";
import { Rules } from "@/sections/Rules";

export default function Home() {
  return (
    <>
      <Header />

      <main id="top" className="flex-1">
        <Hero />
        <Format />
        <Rules />
        <RegisterCta />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
