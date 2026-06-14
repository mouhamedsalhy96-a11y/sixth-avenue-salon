import BookingForm from "@/components/BookingForm";
import SectionTitle from "@/components/SectionTitle";
import { business } from "@/lib/data";

export default function BookingPage() {
  return (
    <main>
      <section className="bg-white/55 py-24">
        <div className="container-soft">
          <SectionTitle
            eyebrow="Book Online"
            title="Request an appointment"
            description="Send your preferred service, date and time. The salon will review your request and contact you to confirm availability."
          />
        </div>
      </section>

      <section className="py-24">
        <div className="container-soft grid gap-8 lg:grid-cols-[1fr_0.7fr]">
          <BookingForm />

          <aside className="rounded-[3rem] bg-[#1F1F1F] p-8 text-white soft-shadow md:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#D8C3B0]">
              Appointment Info
            </p>

            <h2 className="mt-4 font-serif text-3xl font-semibold">
              Your request goes to the salon.
            </h2>

            <p className="mt-5 text-sm leading-7 text-white/70">
              This form sends your appointment request to the owner. Your booking is not confirmed until the salon contacts you.
            </p>

            <div className="mt-8 border-t border-white/10 pt-8">
              <p className="text-sm font-semibold text-white">Phone</p>
              <a
                href={`tel:${business.phone.replace(/\s/g, "")}`}
                className="mt-2 block text-sm text-white/70 transition hover:text-white"
              >
                {business.phone}
              </a>
            </div>

            <div className="mt-8 border-t border-white/10 pt-8">
              <p className="text-sm font-semibold text-white">Opening hours</p>

              <div className="mt-4 space-y-3">
                {business.openingHours.map((item) => (
                  <div
                    key={item.day}
                    className="flex justify-between gap-6 text-sm text-white/65"
                  >
                    <span>{item.day}</span>
                    <span>{item.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}