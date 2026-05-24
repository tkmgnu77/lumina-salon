import { ButtonLink } from "./ButtonLink";
import { SectionHeading } from "./SectionHeading";

const services = [
  { name: "似合わせカット", price: "¥6,600", text: "骨格と髪質を見ながら、毎朝まとまりやすいシルエットへ。" },
  { name: "透明感カラー", price: "¥8,800〜", text: "肌色になじむ柔らかな色味で、品よく明るい印象に。" },
  { name: "髪質改善トリートメント", price: "¥9,900〜", text: "乾燥や広がりを整え、指通りの良い自然なツヤを育てます。" },
  { name: "ヘッドスパ", price: "¥5,500", text: "頭皮をほぐし、目元まで軽くなるようなリラックス時間を。" },
];

export function Services() {
  return (
    <section id="services" className="bg-white/42 py-20 sm:py-28">
      <div className="section-shell">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1fr] lg:items-end">
          <SectionHeading
            eyebrow="Services / Price"
            title="髪の今とこれからに合わせたメニュー。"
            lead="初めての方にもわかりやすい価格設定で、髪質やライフスタイルに合わせた必要なケアを丁寧にご提案します。"
          />
          <div className="lg:justify-self-end">
            <ButtonLink href="#reservation">初回特典つきで相談する</ButtonLink>
          </div>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {services.map((service) => (
            <article
              key={service.name}
              className="rounded-md border border-cocoa/10 bg-ivory p-6 transition hover:-translate-y-1 hover:shadow-soft"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-lg font-bold text-espresso">{service.name}</h3>
                <p className="shrink-0 font-serif text-2xl font-semibold text-blush">
                  {service.price}
                </p>
              </div>
              <p className="mt-4 text-sm leading-7 text-cocoa">{service.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
