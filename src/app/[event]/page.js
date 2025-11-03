import styles from "./event.module.scss";
import CardContainer from "../components/CardContainer/CardContainer";
import FAQ from "../components/FAQ/Faq";
import FloatyPetals from "../components/FloatyPetals/FloatyPetals";
import EmbeddedMap from "../components/embedMap/embedMap";
import Hero from "../components/hero/page";
import cardsMapping from "../lib/cardsData";
import Footer from "../components/Footer/Footer";
import AirportInfo from "../components/AirportInfo/AirportInfo";
import RSVPForm from "../components/RSVP/RSVPForm";

export async function generateMetadata({ params }) {
  // read route params
  const event = params.event;
  // Fallback to first event if event ID not found
  const firstEventId = Object.keys(cardsMapping)[0];
  const eventDetails = cardsMapping[event] || cardsMapping[firstEventId];

  return {
    title: eventDetails.metaTitle,
    description: eventDetails.metaDescription,
    metadataBase: new URL('https://saeed-sons-wedding-invitation.vercel.app'),
  };
}

export default function Event({ params }) {
  // Fallback to first event if event ID not found
  const firstEventId = Object.keys(cardsMapping)[0];
  const SelectedCard = cardsMapping[params.event] || cardsMapping[firstEventId];
  return (
    <>
      <main className={`${styles.main} light`}>
        <FloatyPetals />
        <Hero eventLabel={SelectedCard.label} eventType={SelectedCard.type} />
        <CardContainer cardName={SelectedCard.name} cardDetails={SelectedCard} />
        <div style={{ marginBottom: "2rem" }} />
        <EmbeddedMap mapUrl={SelectedCard.googleMapsEmbedUrl} />
        <div style={{ marginBottom: "3rem" }} />
        <AirportInfo />
        <div style={{ marginBottom: "3rem" }} />
        <RSVPForm eventName={SelectedCard.label} eventDate={SelectedCard.displayDate || SelectedCard.date} />
        <div style={{ marginBottom: "3rem" }} />
        <FAQ card={SelectedCard} />
      </main>
      <Footer />
    </>
  );
}
