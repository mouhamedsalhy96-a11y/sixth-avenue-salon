type ServiceCardProps = {
  title: string;
  description: string;
  items: string[];
};

export default function ServiceCard({ title, description, items }: ServiceCardProps) {
  return (
    <div className="glass-card soft-shadow rounded-[2rem] p-7">
      <h3 className="font-serif text-2xl font-semibold text-[#1F1F1F]">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-[#1F1F1F]/65">{description}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item}
            className="rounded-full bg-[#E7D1C6]/70 px-3 py-1 text-xs font-medium text-[#1F1F1F]/75"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}