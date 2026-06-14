import { Star } from "lucide-react";

type ReviewCardProps = {
  name: string;
  text: string;
  service: string;
};

export default function ReviewCard({ name, text, service }: ReviewCardProps) {
  return (
    <div className="glass-card soft-shadow rounded-[2rem] p-7">
      <div className="flex gap-1 text-[#9C7B6A]">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star key={index} size={18} fill="currentColor" />
        ))}
      </div>
      <p className="mt-5 text-sm leading-7 text-[#1F1F1F]/70">“{text}”</p>
      <div className="mt-6">
        <p className="font-semibold text-[#1F1F1F]">{name}</p>
        <p className="text-xs uppercase tracking-[0.2em] text-[#9C7B6A]">{service}</p>
      </div>
    </div>
  );
}