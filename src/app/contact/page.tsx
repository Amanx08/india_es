import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Image from "next/image";

const contactFields = [
  { label: "Destination", placeholder: "Any destination", type: "select", options: ["Any destination", "India", "Sri Lanka", "Japan", "Australia"] },
  { label: "Which tour are you interested in?", placeholder: "Any tour", type: "select", options: ["Any tour", "Heritage & Culture", "Royal India", "Sri Lanka Explorer"] },
  { label: "Preferred departure date", placeholder: "Any date", type: "select", options: ["Any date", "January", "March", "June"] },
  { label: "No. of passengers", placeholder: "Select number of passengers", type: "select", options: ["Select number of passengers", "1", "2", "3", "4+"] },
  { label: "Preferred departure region", placeholder: "Select an airport", type: "select", options: ["Select an airport", "London Heathrow", "Manchester", "Edinburgh"] },
  { label: "Preferred contact method", placeholder: "Select a contact method", type: "select", options: ["Select a contact method", "Email", "Phone"] },
];

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">

        <section className="flex items-center relative overflow-hidden bg-black text-white m-5 rounded-[20px] w-full" style={{ minHeight: 420 }}>
          <Image
            src="/images/hero-bg.jpg"
            alt="About India Escapes"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/95" />

          <div className="relative container-custom h-full flex flex-col justify-center text-center w-full">
            <p className="text-sm uppercase tracking-[0.35em] text-orange-300 mb-5">About us</p>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-[5.5rem] font-semibold tracking-tight leading-tight">
              Contact Us
            </h1>

          </div>
        </section>

        <section className="bg-white py-20">
          <div className="container-custom">
            <div className="space-y-6">
              <p className="text-sm uppercase tracking-[0.3em] text-gray-500">Home › Contact</p>
              <h1 className="text-4xl lg:text-5xl font-semibold text-gray-900">Contact us</h1>
            </div>
          </div>
        </section>

        <section className="container-custom pb-20">
          <div className="grid gap-12 xl:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-8">
              <div className="rounded-[32px] border border-gray-200 bg-white p-8 shadow-sm">
                <div className="grid gap-6">
                  <div>
                    <label className="block text-xs uppercase tracking-[0.3em] text-gray-500 mb-3">What would you like to get help with?</label>
                    <select className="w-full rounded-3xl border border-gray-200 bg-white px-4 py-3 text-gray-700 focus:border-[#e8461a] focus:outline-none">
                      <option>Discuss a new booking</option>
                      <option>Request a brochure</option>
                      <option>Ask about a tour</option>
                    </select>
                  </div>

                  <div className="grid gap-4 lg:grid-cols-3">
                    {contactFields.slice(0, 3).map((field) => (
                      <div key={field.label}>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">{field.label}</label>
                        <select className="w-full rounded-3xl border border-gray-200 bg-white px-4 py-3 text-gray-700 focus:border-[#e8461a] focus:outline-none">
                          {field.options.map((option) => (
                            <option key={option} value={option}>{option}</option>
                          ))}
                        </select>
                      </div>
                    ))}
                  </div>

                  <div className="grid gap-4 lg:grid-cols-3">
                    {contactFields.slice(3).map((field) => (
                      <div key={field.label}>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">{field.label}</label>
                        <select className="w-full rounded-3xl border border-gray-200 bg-white px-4 py-3 text-gray-700 focus:border-[#e8461a] focus:outline-none">
                          {field.options.map((option) => (
                            <option key={option} value={option}>{option}</option>
                          ))}
                        </select>
                      </div>
                    ))}
                  </div>

                  <div className="grid gap-4 lg:grid-cols-2">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">First name</label>
                      <input type="text" className="w-full rounded-3xl border border-gray-200 bg-white px-4 py-3 text-gray-700 focus:border-[#e8461a] focus:outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Last name</label>
                      <input type="text" className="w-full rounded-3xl border border-gray-200 bg-white px-4 py-3 text-gray-700 focus:border-[#e8461a] focus:outline-none" />
                    </div>
                  </div>

                  <div className="grid gap-4 lg:grid-cols-2">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Email address</label>
                      <input type="email" className="w-full rounded-3xl border border-gray-200 bg-white px-4 py-3 text-gray-700 focus:border-[#e8461a] focus:outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Telephone number</label>
                      <input type="tel" className="w-full rounded-3xl border border-gray-200 bg-white px-4 py-3 text-gray-700 focus:border-[#e8461a] focus:outline-none" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Message</label>
                    <textarea rows={8} className="w-full rounded-[32px] border border-gray-200 bg-white px-4 py-4 text-gray-700 focus:border-[#e8461a] focus:outline-none resize-none" />
                  </div>

                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <input type="checkbox" id="subscribe" className="h-4 w-4 rounded border-gray-300 text-[#e8461a] focus:ring-[#e8461a]" />
                    <label htmlFor="subscribe">I would like to subscribe to your email newsletter to stay updated on latest news and offers</label>
                  </div>

                  <button className="inline-flex items-center justify-center rounded-full bg-[#e8461a] px-10 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#c6330f]">
                    Submit
                  </button>

                  <p className="text-xs text-gray-500 leading-relaxed">
                    In accordance with the latest GDPR data regulations, you can unsubscribe from our emails at any time. You can read our privacy policy that provides further information about how we use personal data.
                  </p>
                </div>
              </div>
            </div>

            <aside className="space-y-6">
              <div className="rounded-[32px] border border-gray-200 bg-white p-8 shadow-sm">
                <p className="text-sm uppercase tracking-[0.3em] text-gray-500">Call us today</p>
                <h2 className="mt-3 text-3xl font-semibold text-gray-900">Call us today</h2>
                <p className="mt-6 text-gray-600 leading-relaxed">
                  To book or make an enquiry call FREE on <span className="font-semibold text-gray-900">0808 501 8182</span>
                </p>
                <p className="mt-2 text-gray-500">From outside the UK: 0044 1695 577 961</p>

                <div className="mt-8 space-y-3 text-sm text-gray-600">
                  {[
                    ["Monday", "09:00 - 17:30"],
                    ["Tuesday", "09:00 - 17:30"],
                    ["Wednesday", "09:00 - 17:30"],
                    ["Thursday", "09:00 - 17:30"],
                    ["Friday", "09:00 - 17:30"],
                    ["Saturday", "09:00 - 17:00"],
                    ["Sunday", "Closed"],
                    ["Bank Holidays", "Closed"],
                  ].map(([day, hours]) => (
                    <div key={day} className="flex items-center justify-between border-b border-gray-100 py-2 text-sm text-gray-600">
                      <span className={day === "Saturday" ? "text-[#e8461a] font-semibold" : ""}>{day}</span>
                      <span className={day === "Saturday" ? "text-[#e8461a] font-semibold" : ""}>{hours}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[32px] border border-gray-200 bg-white p-8 shadow-sm">
                <p className="text-sm uppercase tracking-[0.3em] text-gray-500">Request a brochure</p>
                <p className="mt-3 text-gray-600 leading-relaxed">To order by post or to view our brochures online, please click here.</p>
              </div>

              <div className="rounded-[32px] border border-gray-200 bg-white p-8 shadow-sm">
                <p className="text-sm uppercase tracking-[0.3em] text-gray-500">Come and meet us</p>
                <p className="mt-3 text-gray-600 leading-relaxed">
                  If you would like to come in and discuss our holidays in person, please call <span className="font-semibold text-gray-900">0808 501 8182</span> or email <a href="mailto:enquiries@distantjourneys.co.uk" className="text-[#e8461a] underline">enquiries@distantjourneys.co.uk</a> before coming to make an appointment.
                </p>
              </div>

              <div className="rounded-[32px] border border-gray-200 bg-white p-8 shadow-sm">
                <p className="text-sm uppercase tracking-[0.3em] text-gray-500">Our address</p>
                <p className="mt-3 text-gray-600 leading-relaxed">
                  8 Hatterley Court, Ormskirk, Lancashire, L39 2AY, United Kingdom
                </p>
                <div className="mt-6 overflow-hidden rounded-[24px] border border-gray-200 bg-slate-50">
                  <iframe
                    title="Office location"
                    src="https://maps.google.com/maps?q=8%20Hatterley%20Court%20Ormskirk%20Lancashire%20L39%202AY&t=&z=6&ie=UTF8&iwloc=&output=embed"
                    className="w-full h-56 border-0"
                  />
                </div>
              </div>
            </aside>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
