import Image from "next/image";
import { SectionHeading } from "./SectionHeading";

const styles = [
  {
    name: "Soft Layer",
    tone: "ミルクティーベージュ",
    image:
      "https://images.unsplash.com/photo-1560869713-bf165a9cfac1?auto=format&fit=crop&w=900&q=82",
  },
  {
    name: "Natural Bob",
    tone: "ショコラブラウン",
    image:
      "https://images.unsplash.com/photo-1723879371709-17908244d70a?auto=format&fit=crop&w=900&q=82",
  },
  {
    name: "Airy Long",
    tone: "オリーブグレージュ",
    image:
      "https://images.unsplash.com/photo-1645281365698-483a80514aa5?auto=format&fit=crop&w=900&q=82",
  },
  {
    name: "Clean Medium",
    tone: "シアーベージュ",
    image:
      "https://images.unsplash.com/photo-1572430767624-3b0cab0f6b1d?auto=format&fit=crop&w=900&q=82",
  },
];

export function Gallery() {
  return (
    <section id="gallery" className="py-20 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Style Gallery"
          title="上品に揺れる、やわらかなスタイル。"
          lead="肌なじみのよいカラーと、動きのあるカットで、仕事の日も休日も自然に整うヘアへ。"
          align="center"
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {styles.map((style) => (
            <article key={style.name} className="group">
              <div className="relative aspect-[3/4] overflow-hidden rounded-md bg-linen shadow-soft">
                <Image
                  src={style.image}
                  alt={`${style.name}のヘアスタイルイメージ`}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/24 via-transparent to-transparent" />
              </div>
              <h3 className="mt-5 font-serif text-2xl font-semibold text-espresso">
                {style.name}
              </h3>
              <p className="mt-1 text-sm text-cocoa">{style.tone}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
