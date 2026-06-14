import Image from "next/image";
import Link from "next/link";
import { CalendarDays, MapPin, Sparkles, Star } from "lucide-react";
import GalleryGrid from "@/components/GalleryGrid";
import ReviewCard from "@/components/ReviewCard";
import SectionTitle from "@/components/SectionTitle";
import ServiceCard from "@/components/ServiceCard";
import { business, homeGalleryImages, reviews, services } from "@/lib/data";

export default function HomePage() {
  return (
    <main>
      <section className="relative overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-[#E7D1C6]/50 blur-3xl" />

        <div className="container-soft relative grid min-h-[780px] items-center gap-12 py-16 md:grid-cols-[1fr_0.9fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#9C7B6A]/20 bg-white/60 px-4 py-2 text-sm font-medium text-[#1F1F1F]/70">
              <Star size={16} fill="#9C7B6A" className="text-[#9C7B6A]" />
              Rated {business.rating} by local clients
            </div>

            <h1 className="mt-7 font-serif text-5xl font-semibold leading-tight tracking-tight text-[#1F1F1F] md:text-7xl">
              Hair & beauty with a soft luxury finish.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-[#1F1F1F]/65">
              A welcoming salon in Ulverston offering hair styling, colour,
              nails, brows, lashes, makeup, barbering and beauty treatments.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/booking"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1F1F1F] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#9C7B6A]"
              >
                <CalendarDays size={18} />
                Request Appointment
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center justify-center rounded-full border border-[#9C7B6A]/25 px-7 py-3 text-sm font-semibold text-[#1F1F1F] transition hover:border-[#9C7B6A]"
              >
                View Services
              </Link>
            </div>

            <div className="mt-10 flex items-start gap-3 text-sm leading-6 text-[#1F1F1F]/60">
              <MapPin className="mt-1 shrink-0 text-[#9C7B6A]" size={18} />
              <span>{business.address}</span>
            </div>
          </div>

          <div className="relative">
            <div className="relative h-[620px] overflow-hidden rounded-[3rem] soft-shadow">
              <Image
                src="/images/blonde-waves.png"
                alt="Soft blonde wavy hair styling result"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 45vw"
                className="object-cover"
              />
            </div>

            <div className="absolute -bottom-8 -left-8 hidden max-w-xs rounded-[2rem] bg-white p-6 soft-shadow md:block">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E7D1C6]">
                  <Sparkles className="text-[#9C7B6A]" />
                </div>
                <div>
                  <p className="font-semibold text-[#1F1F1F]">Fresh styles</p>
                  <p className="text-sm text-[#1F1F1F]/60">
                    Hair, nails & beauty
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-soft">
          <SectionTitle
            eyebrow="Services"
            title="Everything for your next appointment"
            description="From colour work and hair styling to nails, brows, lashes and beauty treatments, the salon offers practical services with a polished finish."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {services.slice(0, 6).map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white/55 py-24">
        <div className="container-soft">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionTitle
              eyebrow="Gallery"
              title="Featured salon work"
              description="A quick look at selected hair, nails, brows and aesthetics results."
              align="left"
            />

            <Link
              href="/gallery"
              className="inline-flex items-center justify-center rounded-full border border-[#9C7B6A]/25 px-7 py-3 text-sm font-semibold text-[#1F1F1F] transition hover:border-[#9C7B6A]"
            >
              View Full Gallery
            </Link>
          </div>

          <GalleryGrid images={homeGalleryImages} compact />
        </div>
      </section>

      <section className="py-24">
        <div className="container-soft">
          <SectionTitle
            eyebrow="Reviews"
            title="Loved by local clients"
            description="Clients highlight the friendly team, great results and welcoming salon experience."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {reviews.slice(0, 3).map((review) => (
              <ReviewCard key={review.name} {...review} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-soft">
          <div className="overflow-hidden rounded-[3rem] bg-[#1F1F1F] p-8 text-white soft-shadow md:p-14">
            <div className="grid gap-10 md:grid-cols-[1fr_0.8fr] md:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#D8C3B0]">
                  Book Online
                </p>

                <h2 className="mt-4 font-serif text-4xl font-semibold md:text-5xl">
                  Ready for your next appointment?
                </h2>

                <p className="mt-5 max-w-xl text-sm leading-7 text-white/70">
                  Send your preferred service, date and time. The salon owner can
                  review your request and get back to you.
                </p>
              </div>

              <div className="flex md:justify-end">
                <Link
                  href="/booking"
                  className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3 text-sm font-semibold text-[#1F1F1F] transition hover:bg-[#D8C3B0]"
                >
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