import DestinationCard from "@/components/DestinationCard";

export const metadata = {
  title: "Destinations",
  description: "Explore handpicked destinations across India and the world."
};

const destinations = [
  ["Kerala Backwaters", "India", "5–7 days", "Slow mornings, emerald waterways, spice-scented villages and a houseboat night.", "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1000&q=85"],
  ["Himachal Mountains", "India", "6–9 days", "Pine forests, mountain villages, riverside stays and crisp Himalayan air.", "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1000&q=85"],
  ["Ladakh", "India", "7–10 days", "High-altitude landscapes, ancient monasteries and unforgettable mountain roads.", "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1000&q=85"],
  ["Andaman Islands", "India", "5–8 days", "Clear blue water, quiet beaches, coral reefs and slow island days.", "https://images.unsplash.com/photo-1589979481223-deb893043163?auto=format&fit=crop&w=1000&q=85"],
  ["Goa", "India", "4–6 days", "Beyond the party: heritage lanes, hidden beaches, local food and relaxed luxury.", "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1000&q=85"],
  ["Kenya Safari", "Africa", "7–9 days", "Wildlife, wide-open savannahs and sunrise game drives in the Masai Mara.", "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1000&q=85"],
  ["Vietnam", "International", "8–10 days", "Lantern-lit streets, limestone bays, incredible food and warm culture.", "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1000&q=85"],
  ["Tanzania Safari", "Africa", "8–11 days", "Serengeti plains, Ngorongoro landscapes and unforgettable wildlife encounters.", "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1000&q=85"],
  ["Iceland", "Europe", "7–10 days", "Waterfalls, volcanic landscapes, hot springs and dramatic northern skies.", "https://images.unsplash.com/photo-1520769669658-f07657f5a307?auto=format&fit=crop&w=1000&q=85"],
  ["Sri Lanka", "Asia", "7–10 days", "Tea country, ancient cities, tropical beaches and wonderful food.", "https://images.unsplash.com/photo-1588598198321-9735fd5244b0?auto=format&fit=crop&w=1000&q=85"]
].map(([name, region, duration, description, image]) => ({ name, region, duration, description, image }));

export default function DestinationsPage() {
  return (
    <>
      <section className="bg-[#edf1e9] py-20">
        <div className="container max-w-4xl text-center">
          <span className="text-xs font-bold uppercase tracking-[.25em] text-[#b4872e]">Explore the world</span>
          <h1 className="mt-3 text-5xl font-bold text-[#163b35]">Where will your story begin?</h1>
          <p className="mx-auto mt-5 max-w-2xl leading-7 text-[#65716c]">From slow Indian escapes to wild African adventures, discover places selected for their character, beauty and sense of wonder.</p>
        </div>
      </section>
      <section className="py-20">
        <div className="container grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {destinations.map((destination) => <DestinationCard key={destination.name} destination={destination} />)}
        </div>
      </section>
    </>
  );
}
