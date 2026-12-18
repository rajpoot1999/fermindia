import PageHero from '../components/PageHero.jsx';
import Booking from '../components/Booking.jsx';

export default function BookingPage() {
  return (
    <>
      <PageHero
        eyebrow="Consultation"
        title="Book a free design consultation."
        sub="A 45-minute chat with a principal designer. Zero pressure, zero cost, zero obligation."
        crumbs={[{ label: 'Book Consultation' }]}
      />
      <Booking />
    </>
  );
}
