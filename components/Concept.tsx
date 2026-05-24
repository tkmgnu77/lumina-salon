import { SectionHeading } from "./SectionHeading";

const concepts = [
  "骨格・髪質・ライフスタイルまで見つめるカウンセリング",
  "自然光が入る落ち着いた空間と、ほどよい距離感の接客",
  "自宅でも整えやすい再現性を大切にしたデザイン",
];

export function Concept() {
  return (
    <section id="concept" className="py-20 sm:py-28">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.95fr_1fr] lg:items-center">
        <div className="aspect-[5/4] rounded-md bg-[linear-gradient(135deg,#f5ecdf,#d3baa0_52%,#806554)] shadow-soft" />
        <div>
          <SectionHeading
            eyebrow="Concept"
            title="光をまとうような、自然体の美しさ。"
            lead="LUMINAは、トレンドをそのまま重ねるのではなく、その人の雰囲気にすっとなじむヘアを大切にするサロンです。静かで清潔感のある空間で、髪も気持ちも整う時間をお過ごしください。"
          />
          <ul className="mt-8 space-y-4">
            {concepts.map((concept) => (
              <li
                key={concept}
                className="flex gap-4 rounded-md border border-cocoa/10 bg-white/45 p-4 text-sm leading-7 text-cocoa"
              >
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-blush" />
                <span>{concept}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
