import "../App.css";
import { AboutSection } from "../my_components/home/about_section";
import { MenuSection } from "../my_components/home/menu_section";
import { Reservations } from "../my_components/home/reservation_section";
import { LocationAndContact } from "../my_components/home/contact_section";
import { EventsAndOffers } from "../my_components/home/imageGallerySection";
import { HeroSection } from "../my_components/home/hero_section";

export default function Homepage() {
  return (
    <>
      <HeroSection />
      <div>
        <AboutSection />
      </div>
      <MenuSection />
      <Reservations />
      <LocationAndContact />
      <div className="hidden">
        <EventsAndOffers />
      </div>
    </>
  );
}
