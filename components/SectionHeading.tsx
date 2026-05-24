type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  lead: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : ""}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      <p className={`section-lead ${align === "center" ? "mx-auto" : ""}`}>
        {lead}
      </p>
    </div>
  );
}
