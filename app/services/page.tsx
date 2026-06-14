import Link from "next/link";
import { CalendarDays, Check } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import ServiceCard from "@/components/ServiceCard";
import { services } from "@/lib/data";

export default function ServicesPage() {
  return (
    <main>
      <section className="bg-white/55 py-24">
        <div className="container-soft">
          <SectionTitle
            eyebrow="Services"
            title="Hair, beauty and aesthetics services"
            description="Explore the salon’s main service areas, from hair styling and colour to nails, brows, lashes, makeup and aesthetics."
          />
        </div>
      </section>

      <section className="py-24">
        <div className="container-soft">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-soft">
          <div className="rounded-[3rem] bg-[#1F1F1F] p-8 text-white soft-shadow md:p-14">
            <div className="grid gap-10 md:grid-cols-[1fr_0.7fr] md:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#D8C3B0]">
                  Not sure what to book?
                </p>
                <h2 className="mt-4 font-serif text-4xl font-semibold">
                  Send a request and the salon can guide you.
                </h2>
                <div className="mt-8 grid gap-4 text-sm text-white/75 sm:grid-cols-2">
                  {[
                    "Choose your preferred service",
                    "Pick a date and time",
                    "Add details about your goal",
                    "Wait for confirmation",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <Check size={18} className="text-[#D8C3B0]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex md:justify-end">
                <Link
                  href="/booking"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-semibold text-[#1F1F1F] transition hover:bg-[#F8F3EF]"
                >
                  <CalendarDays size={18} />
                  Request Appointment
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}