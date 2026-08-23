import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Image from "next/image";
import Link from "next/link";
import destinationsData from "@/../data/destinations.json";

export default function DestinationsPage() {
  const { heading, destinations } = destinationsData;

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1 bg-[#f8f7f4]">

        <section className="flex items-center relative overflow-hidden bg-black text-white m-5 rounded-[20px]" style={{ minHeight: 520 }}>
          <Image
            src="/images/hero-bg.jpg"
            alt="Destinations"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-black/90" />

          <div className="relative container-custom h-full flex flex-col justify-center py-24 text-center">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[64px] font-medium text-white leading-tight">
              Discover the best places to travel.
            </h1>
            <p className="mt-6 max-w-3xl mx-auto text-base md:text-lg text-gray-200 leading-relaxed">
              Explore our escorted tours across the world’s most inspiring countries, with expertly crafted itineraries, award-winning service and flexible booking offers.
            </p>

            <p className="text-sm uppercase tracking-[0.35em] text-orange-300 my-4 ">Home › Destinations</p>
          </div>
        </section> 

        <section className="container-custom py-16">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="section-heading text-4xl">{heading}</h2>
            <p className="mt-5 text-gray-600 leading-relaxed">
              Travel with confidence and discover destinations shaped by local insight, thoughtful service and unforgettable experiences.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {destinations.map((destination) => (
              <Link
                key={destination.id}
                href={`/destinations/${destination.id}`}
                className="group block overflow-hidden rounded-[28px] border border-gray-200 bg-white shadow-sm transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="relative h-72 overflow-hidden">
                  <Image
                    src={destination.image}
                    alt={destination.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <h3 className="text-2xl font-semibold text-gray-900">{destination.name}</h3>
                    <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#e8461a]">Offer</span>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed mb-5">{destination.description}</p>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-sm text-gray-700 font-semibold">{destination.offer}</span>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-[#e8461a] transition-colors duration-200 group-hover:bg-[#e8461a] group-hover:text-white">→</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="bg-white py-16">
          <div className="container-custom">
            <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] items-center">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-gray-500 mb-4">Why choose our destinations</p>
                <h2 className="section-heading text-4xl">Travel with award-winning expertise.</h2>
                <p className="mt-6 text-gray-600 leading-relaxed">
                  Every destination is supported by our experienced team, trusted local partners and a commitment to value, safety and unforgettable experiences.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  "Handpicked guided itineraries",
                  "Small groups and private options",
                  "Award-winning customer service",
                  "Flexible booking offers",
                ].map((item) => (
                  <div key={item} className="rounded-[28px] border border-gray-200 bg-[#f8f7f4] p-6">
                    <p className="text-sm font-semibold text-gray-900">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        
      </main>

      <Footer />
    </div>
  );
}
