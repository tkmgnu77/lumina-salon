import { SectionHeading } from "./SectionHeading";

const staff = [
  { name: "Mio Arai", role: "Top Stylist", text: "透明感カラーと顔まわりの似合わせが得意。丁寧な提案で初めての方にも人気。" },
  { name: "Kana Sato", role: "Care Specialist", text: "髪質改善とヘッドスパを担当。扱いやすい髪を長く育てるケアを提案。" },
  { name: "Yui Takahashi", role: "Stylist", text: "ナチュラルボブと柔らかなレイヤーが得意。日常になじむ抜け感を演出。" },
];

export function Staff() {
  return (
    <section id="staff" className="bg-linen/55 py-20 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Staff"
          title="髪の悩みを、話しやすい距離感で。"
          lead="小さな違和感も相談しやすいように、施術前の対話を大切にしています。"
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {staff.map((member, index) => (
            <article key={member.name} className="rounded-md bg-ivory p-5 shadow-soft">
              <div
                className={`aspect-[4/3] rounded-md bg-gradient-to-br ${
                  index === 0
                    ? "from-[#f7efe4] to-[#b98d7d]"
                    : index === 1
                      ? "from-[#d8c4aa] to-[#7b8a78]"
                      : "from-[#efe4d5] to-[#806554]"
                }`}
                role="img"
                aria-label={`${member.name}のスタッフ写真プレースホルダー`}
              />
              <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-sage">
                {member.role}
              </p>
              <h3 className="mt-2 font-serif text-3xl font-semibold text-espresso">
                {member.name}
              </h3>
              <p className="mt-4 text-sm leading-7 text-cocoa">{member.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
