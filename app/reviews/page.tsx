import Link from "next/link";
import { Star } from "lucide-react";
import ReviewCard from "@/components/ReviewCard";
import SectionTitle from "@/components/SectionTitle";
import { business, reviews } from "@/lib/data";

export default function ReviewsPage() {
  return (
    <main>
      <section className="bg-white/55 py-24">
        <div className="container-soft">
          <SectionTitle
            eyebrow="Reviews"
            title="Five-star local feedback"
            description="Clients mention great results, helpful advice, a welcoming team and a lovely salon experience."
          />

          <div className="mx-auto mt-10 flex w-fit items-center gap-3 rounded-full bg-white px-6 py-3 soft-shadow">
            <div className="flex text-[#9C7B6A]">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} size={18} fill="currentColor" />
              ))}
            </div>

            <p className="text-sm font-semibold text-[#1F1F1F]">
              {business.rating} rated on Google
            </p>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-soft">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review) => (
              <ReviewCard key={review.name} {...review} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/booking"
              className="inline-flex rounded-full bg-[#1F1F1F] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#9C7B6A]"
            >
              Book Your Appointment
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}