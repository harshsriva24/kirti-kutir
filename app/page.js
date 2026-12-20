/**
 * page.js - the home page, top to bottom. Each part lives in its own file in /components.
 */
import Hero from "@/components/Hero";
import Arrival from "@/components/Arrival";
import Tour from "@/components/Tour";
import Rooms from "@/components/Rooms";
import EveningSection from "@/components/EveningSection";
import Practical from "@/components/Practical";
import Faq from "@/components/Faq";
import Reviews from "@/components/Reviews";
import Location from "@/components/Location";
import ChooseStay from "@/components/ChooseStay";
import TripPlanner from "@/components/TripPlanner";
import ScootyBooking from "@/components/ScootyBooking";
import FinalCall from "@/components/FinalCall";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <TripPlanner />
      <Arrival />
      <Tour />
      <Rooms />
      <EveningSection />
      <Practical />
      <Faq />
      <Reviews />
      <Location />
      <ChooseStay />
      <ScootyBooking />
      <FinalCall />
      <Footer />
    </>
  );
}
