import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Collection } from "@/components/Collection";
import { Services } from "@/components/Services";
import { Heritage } from "@/components/Heritage";
import { Reviews } from "@/components/Reviews";
import { Visit } from "@/components/Visit";
import { Footer } from "@/components/Footer";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Optician",
  name: "Niocon Optics",
  alternateName: "New India Optical Co.",
  image: "https://niocon-optics.example/og.png",
  url: "https://niocon-optics.example",
  telephone: "+91 98929 71499",
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Chhotalal Bhuvan Soc, 416, Kalbadevi Rd, opp. Vasantwadi, Marine Lines East, Wagh Wadi",
    addressLocality: "Kalbadevi, Mumbai",
    postalCode: "400002",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 18.9474,
    longitude: 72.8288,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "10:00",
      closes: "20:30",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "198",
  },
  foundingDate: "1936",
};

export default function Page() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Nav />
      <Hero />
      <Collection />
      <Services />
      <Heritage />
      <Reviews />
      <Visit />
      <Footer />
    </main>
  );
}
