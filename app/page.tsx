import { Access } from "@/components/Access";
import { Concept } from "@/components/Concept";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Reservation } from "@/components/Reservation";
import { Reviews } from "@/components/Reviews";
import { Services } from "@/components/Services";
import { Staff } from "@/components/Staff";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Concept />
        <Services />
        <Gallery />
        <Staff />
        <Reviews />
        <Access />
        <Reservation />
      </main>
      <Footer />
    </>
  );
}
