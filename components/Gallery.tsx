import { SectionHeading } from "./SectionHeading";

const styles = [
  {
    name: "Soft Layer",
    category: "Layer / Color",
    tone: "ミルクティーベージュ",
    text: "顔まわりに軽さを入れた、柔らかく動くロングレイヤー。",
    gradient: "from-[#d8c4aa] via-[#f9efe5] to-[#b78072]",
    accent: "bg-blush",
  },
  {
    name: "Natural Bob",
    category: "Bob / Care",
    tone: "ショコラブラウン",
    text: "首元をきれいに見せる、まとまりのよい上品なボブ。",
    gradient: "from-[#806554] via-[#d8c4aa] to-[#f8eee4]",
    accent: "bg-sage",
  },
  {
    name: "Airy Long",
    category: "Long / Gloss",
    tone: "オリーブグレージュ",
    text: "赤みを抑えた透明感カラーで、光に透ける軽い質感へ。",
    gradient: "from-[#7b8a78] via-[#efe4d5] to-[#c99184]",
    accent: "bg-cocoa",
  },
  {
    name: "Clean Medium",
    category: "Medium / Arrange",
    tone: "シアーベージュ",
    text: "仕事の日も休日も扱いやすい、清潔感のあるミディアム。",
    gradient: "from-[#fbf7ef] via-[#d3baa0] to-[#6e5644]",
    accent: "bg-sand",
  },
];

export function Gallery() {
  return (
    <section id="gallery" className="py-20 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Style Gallery"
          title="上品に揺れる、やわらかなヘア。"
          lead="肌なじみのよいカラーと動きのあるカットで、仕事の日も休日も自然に整うスタイルへ。"
          align="center"
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {styles.map((style) => (
            <article
              key={style.name}
              className="group overflow-hidden rounded-md border border-cocoa/10 bg-white/62 shadow-[0_18px_50px_rgba(63,48,40,0.08)] transition hover:-translate-y-1 hover:shadow-soft"
            >
              <div
                className={`relative aspect-[3/4] overflow-hidden bg-gradient-to-br ${style.gradient}`}
                role="img"
                aria-label={`${style.name}のヘアスタイル作品イメージ`}
              >
                <div className="absolute inset-x-[18%] top-[9%] h-[74%] rounded-t-full bg-[linear-gradient(145deg,rgba(255,255,255,0.62),rgba(63,48,40,0.18))]" />
                <div className="absolute left-[26%] top-[16%] h-[38%] w-[48%] rounded-t-full bg-[radial-gradient(circle_at_50%_26%,rgba(255,255,255,0.72),rgba(110,86,68,0.35)_58%,rgba(63,48,40,0.62)_100%)] shadow-[0_18px_40px_rgba(63,48,40,0.2)]" />
                <div className="absolute bottom-[19%] left-[22%] h-[24%] w-[56%] rounded-t-[45%] bg-[linear-gradient(135deg,rgba(255,255,255,0.52),rgba(63,48,40,0.28))]" />
                <div className={`absolute left-4 top-4 h-2 w-12 rounded-full ${style.accent}`} />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/28 via-transparent to-white/12" />
              </div>
              <div className="p-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-sage">
                  {style.category}
                </p>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-espresso">
                  {style.name}
                </h3>
                <p className="mt-1 text-sm font-bold text-cocoa">{style.tone}</p>
                <p className="jp-copy mt-4 text-sm leading-7 text-cocoa/82">
                  {style.text}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
