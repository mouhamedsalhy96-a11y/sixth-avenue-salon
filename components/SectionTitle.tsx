type SectionTitleProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export default function SectionTitle({
  eyebrow,
  title,
  description,
  align = "center",
}: SectionTitleProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#9C7B6A]">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-[#1F1F1F] md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-base leading-8 text-[#1F1F1F]/65">{description}</p>
      )}
    </div>
  );
}