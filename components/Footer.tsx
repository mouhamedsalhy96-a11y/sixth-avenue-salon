import Link from "next/link";
import { business } from "@/lib/data";

export default function Footer() {
  const phoneHref = `tel:${business.phone.replace(/\s/g, "")}`;

  return (
    <footer className="border-t border-[#9C7B6A]/10 bg-[#1F1F1F] text-white">
      <div className="container-soft grid gap-10 py-14 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <div className="font-serif text-3xl font-semibold">6th Avenue</div>
          <div className="mt-1 text-sm uppercase tracking-[0.28em] text-[#D8C3B0]">
            Hair & Beauty
          </div>
          <p className="mt-5 max-w-md text-sm leading-7 text-white/70">
            A welcoming hair and beauty salon in Ulverston offering hair, nails,
            brows, lashes, makeup, barbering and beauty treatments.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D8C3B0]">
            Visit
          </h3>
          <p className="mt-4 text-sm leading-7 text-white/70">
            {business.address}
          </p>
          <a
            href={business.mapUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-block text-sm font-semibold text-[#D8C3B0] transition hover:text-white"
          >
            Open Map
          </a>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D8C3B0]">
            Contact
          </h3>
          <a href={phoneHref} className="mt-4 block text-sm text-white/70">
            {business.phone}
          </a>
          <Link
            href="/booking"
            className="mt-5 inline-block rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#1F1F1F] transition hover:bg-[#D8C3B0]"
          >
            Request Appointment
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10 py-5">
        <div className="container-soft flex flex-col justify-between gap-3 text-xs text-white/50 md:flex-row">
          <p>
            © {new Date().getFullYear()} 6th Avenue Hair & Beauty. All rights
            reserved.
          </p>
          <p>Website built for salon bookings and enquiries.</p>
        </div>
      </div>
    </footer>
  );
}