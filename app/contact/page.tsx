import Link from "next/link";
import { CalendarDays, Clock, MapPin, Phone } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import { business } from "@/lib/data";

export default function ContactPage() {
  const phoneHref = `tel:${business.phone.replace(/\s/g, "")}`;

  return (
    <main>
      <section className="bg-white/55 py-24">
        <div className="container-soft">
          <SectionTitle
            eyebrow="Contact"
            title="Visit the salon in Ulverston"
            description="Find the salon address, opening hours and contact details. For appointments, send a booking request online or call the salon directly."
          />
        </div>
      </section>

      <section className="py-24">
        <div className="container-soft grid gap-8 lg:grid-cols-[1fr_0.9fr]">
          <div className="glass-card soft-shadow rounded-[3rem] p-8 md:p-10">
            <h2 className="font-serif text-3xl font-semibold text-[#1F1F1F]">
              Salon details
            </h2>

            <div className="mt-8 space-y-6">
              <div className="flex gap-4">
                <MapPin className="mt-1 shrink-0 text-[#9C7B6A]" />
                <div>
                  <p className="font-semibold text-[#1F1F1F]">Address</p>
                  <p className="mt-1 text-sm leading-7 text-[#1F1F1F]/65">
                    {business.address}
                  </p>
                  <a
                    href={business.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-block text-sm font-semibold text-[#9C7B6A]"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <Phone className="mt-1 shrink-0 text-[#9C7B6A]" />
                <div>
                  <p className="font-semibold text-[#1F1F1F]">Phone</p>
                  <a
                    href={phoneHref}
                    className="mt-1 inline-block text-sm font-semibold text-[#9C7B6A]"
                  >
                    {business.phone}
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <Clock className="mt-1 shrink-0 text-[#9C7B6A]" />
                <div>
                  <p className="font-semibold text-[#1F1F1F]">Opening hours</p>
                  <div className="mt-3 space-y-2">
                    {business.openingHours.map((item) => (
                      <div
                        key={item.day}
                        className="flex max-w-sm justify-between gap-8 text-sm text-[#1F1F1F]/65"
                      >
                        <span>{item.day}</span>
                        <span>{item.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/booking"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1F1F1F] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#9C7B6A]"
              >
                <CalendarDays size={18} />
                Request Appointment
              </Link>

              <a
                href={phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#9C7B6A]/25 px-7 py-3 text-sm font-semibold text-[#1F1F1F] transition hover:border-[#9C7B6A]"
              >
                <Phone size={18} />
                Call Salon
              </a>
            </div>
          </div>

          <div className="h-[560px] overflow-hidden rounded-[3rem] bg-white soft-shadow">
            <iframe
              src="https://www.google.com/maps?q=18%20New%20Market%20St%2C%20Ulverston%2C%20Cumbria%20LA12%207LN&output=embed"
              width="100%"
              height="100%"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0"
              title="6th Avenue Hair & Beauty location map"
            />
          </div>
        </div>
      </section>
    </main>
  );
}