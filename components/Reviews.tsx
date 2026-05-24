import { SectionHeading } from "./SectionHeading";

const reviews = [
  { name: "30代・会社員", text: "落ち着いた雰囲気で相談しやすく、色落ちまできれいでした。朝のスタイリングも楽になりました。" },
  { name: "20代・販売職", text: "初めてでも緊張しない空気感。顔まわりのカットが自然で、友人にも褒められました。" },
  { name: "40代・自営業", text: "白髪が気になり始めた悩みにも丁寧に対応してくれて、上品な明るさに仕上がりました。" },
];

export function Reviews() {
  return (
    <section id="reviews" className="py-20 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Reviews"
          title="また来たくなる理由を、ひとつずつ。"
          lead="仕上がりだけでなく、過ごす時間の心地よさにもご満足いただいています。"
          align="center"
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {reviews.map((review) => (
            <figure key={review.name} className="rounded-md border border-cocoa/10 bg-white/55 p-6">
              <div className="flex gap-1 text-blush" aria-label="5つ星評価">
                ★★★★★
              </div>
              <blockquote className="mt-5 text-sm leading-8 text-cocoa">
                “{review.text}”
              </blockquote>
              <figcaption className="mt-5 text-sm font-bold text-espresso">
                {review.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
