import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Image from "next/image";
import Link from "next/link";
import { getTourByCountryAndSlug, getAllTourParams } from "@/lib/tours";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ country: string; tour: string }>;
}

export function generateStaticParams() {
  return getAllTourParams();
}

export default async function TourDetailPage({ params }: PageProps) {
  const resolvedParams = await params;
  const tour = getTourByCountryAndSlug(resolvedParams.country, resolvedParams.tour);

  if (!tour) {
    return notFound();
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        <section className="relative overflow-hidden bg-black text-white" style={{ minHeight: 560 }}>
          <Image
            src={tour.image}
            alt={tour.title}
            fill
            className="object-cover"
            sizes="100vw"
          />

          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/35 to-black/95" />
          <div className="relative container-custom h-full flex items-end pb-24">
            <div className="max-w-3xl">
              <p className="text-xs uppercase tracking-[0.35em] text-orange-300 mb-4">
                {tour.country}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
                {tour.title}
              </h1>
              <p className="mt-6 text-base sm:text-lg text-gray-200 max-w-2xl">
                {tour.summary}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-gray-300">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-sm">
                  <span className="h-2.5 w-2.5 rounded-full bg-orange-300" />
                  {tour.duration}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-sm">
                  <span className="h-2.5 w-2.5 rounded-full bg-orange-300" />
                  {tour.departing}
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="sticky top-[70px] z-20 border-b border-gray-200 bg-white/95 backdrop-blur-sm">
          <div className="container-custom">
            <div className="flex flex-wrap items-center gap-3 py-4 text-sm font-semibold uppercase tracking-[0.25em] text-gray-700">
              <a href="#overview" className="transition-colors hover:text-primary-500">Overview</a>
              <span className="text-gray-300">|</span>
              <a href="#highlights" className="transition-colors hover:text-primary-500">Highlights</a>
              <span className="text-gray-300">|</span>
              <a href="#itinerary" className="transition-colors hover:text-primary-500">Itinerary</a>
              <span className="text-gray-300">|</span>
              <a href="#inclusions" className="transition-colors hover:text-primary-500">Inclusions</a>
              <span className="text-gray-300">|</span>
              <a href="#gallery" className="transition-colors hover:text-primary-500">Gallery</a>
            </div>
          </div>
        </section>

        <section className="container-custom py-20 grid gap-12 lg:grid-cols-[1.7fr_0.95fr]">
          <div className="space-y-10">
            <div id="overview" className="rounded-[32px] border border-gray-200 bg-white p-8 shadow-sm">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-gray-500">Tour overview</p>
                  <h2 className="section-heading mt-3 text-3xl">A journey for first-time explorers</h2>
                </div>
                <div className="rounded-full bg-slate-50 px-5 py-3 text-sm font-semibold text-gray-700">
                  {tour.priceFrom} {tour.pricePer}
                </div>
              </div>
              <p className="mt-6 text-gray-600 leading-relaxed">{tour.overview}</p>
            </div>

            <div id="highlights" className="rounded-[32px] border border-gray-200 bg-white p-8 shadow-sm">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-gray-500">What to expect</p>
                  <h2 className="section-heading mt-3 text-3xl">Trip highlights</h2>
                </div>
                <span className="text-sm text-gray-500">{tour.highlights.length} highlights</span>
              </div>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {tour.highlights.map((highlight) => (
                  <div key={highlight} className="rounded-3xl border border-gray-200 bg-slate-50 p-6 text-gray-700">
                    <p className="font-semibold text-gray-900">{highlight}</p>
                  </div>
                ))}
              </div>
            </div>

            <div id="itinerary" className="rounded-[32px] border border-gray-200 bg-white p-8 shadow-sm">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-gray-500">Itinerary preview</p>
                  <h2 className="section-heading mt-3 text-3xl">Day by day at a glance</h2>
                </div>
                <span className="text-sm text-gray-500">{tour.itinerary.length} stops</span>
              </div>
              <div className="mt-8 space-y-4">
                {tour.itinerary.map((item) => (
                  <div key={item.day} className="rounded-[24px] border border-gray-200 bg-slate-50 p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3 text-sm uppercase tracking-[0.2em] text-primary-600">
                      <span>{item.day}</span>
                    </div>
                    <p className="mt-3 text-gray-700 leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div id="inclusions" className="rounded-[32px] border border-gray-200 bg-white p-8 shadow-sm">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-gray-500">Included in the price</p>
                  <h2 className="section-heading mt-3 text-3xl">What’s included</h2>
                </div>
                <span className="text-sm text-gray-500">Make planning easy</span>
              </div>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {tour.inclusions.map((item) => (
                  <div key={item} className="rounded-3xl border border-gray-200 bg-slate-50 p-6 text-gray-700">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="sticky top-[100px] space-y-6">
              <div className="rounded-[32px] border border-gray-200 bg-black/95 p-8 text-white shadow-lg">
                <p className="text-sm uppercase tracking-[0.3em] text-orange-300">Tour starting price</p>
                <div className="mt-4 text-4xl font-semibold">{tour.priceFrom}</div>
                <p className="mt-2 text-sm text-gray-200">{tour.pricePer}</p>
                <div className="mt-6 space-y-3 text-sm text-gray-200">
                  {tour.priceDetails.map((item) => (
                    <div key={item.label} className="flex items-center justify-between rounded-3xl bg-white/10 p-4">
                      <span>{item.label}</span>
                      <span className="font-semibold">{item.value}</span>
                    </div>
                  ))}
                </div>
                <Link href="/contact" className="btn-primary mt-8 inline-flex w-full justify-center">
                  Book this tour
                </Link>
              </div>

              <div className="rounded-[32px] border border-gray-200 bg-white p-8 shadow-sm">
                <h3 className="text-xl font-semibold text-gray-900">Departure months</h3>
                <div className="mt-5 grid gap-3">
                  {tour.departureDates.map((date) => (
                    <span key={date} className="rounded-3xl bg-slate-50 px-4 py-3 text-sm text-gray-700">
                      {date}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-[32px] border border-gray-200 bg-white p-8 shadow-sm">
                <h3 className="text-xl font-semibold text-gray-900">Need help planning?</h3>
                <p className="mt-4 text-gray-600">Our travel experts can tailor this itinerary and arrange flights, upgrades and extensions.</p>
                <Link href="/contact" className="btn-primary mt-6 inline-flex w-full justify-center">
                  Talk to an expert
                </Link>
              </div>
            </div>
          </aside>
        </section>

        <section id="gallery" className="container-custom pb-20">
          <div className="mb-10">
            <p className="text-sm uppercase tracking-[0.3em] text-gray-500">Photo story</p>
            <h2 className="section-heading mt-3 text-3xl">A glimpse of the journey</h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {tour.gallery.map((src) => (
              <div key={src} className="relative overflow-hidden rounded-[32px] bg-slate-100 h-72">
                <Image src={src} alt={`${tour.title} image`} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 33vw" />
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
