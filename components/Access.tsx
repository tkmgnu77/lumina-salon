import { ButtonLink } from "./ButtonLink";
import { SectionHeading } from "./SectionHeading";

export function Access() {
  return (
    <section id="access" className="bg-white/42 py-20 sm:py-28">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <SectionHeading
            eyebrow="Access"
            title="表参道駅から徒歩4分。"
            lead="買い物やお仕事帰りにも立ち寄りやすい、静かな路地にあるプライベート感のあるサロンです。"
          />
          <dl className="mt-8 grid gap-4 text-sm text-cocoa">
            <div className="flex border-b border-cocoa/12 pb-4">
              <dt className="w-24 shrink-0 font-bold text-espresso">住所</dt>
              <dd>東京都港区南青山3-12-8 Lumina Terrace 2F</dd>
            </div>
            <div className="flex border-b border-cocoa/12 pb-4">
              <dt className="w-24 shrink-0 font-bold text-espresso">営業時間</dt>
              <dd>平日 10:00-20:00 / 土日祝 9:00-19:00</dd>
            </div>
            <div className="flex border-b border-cocoa/12 pb-4">
              <dt className="w-24 shrink-0 font-bold text-espresso">定休日</dt>
              <dd>火曜日</dd>
            </div>
          </dl>
          <div className="mt-8">
            <ButtonLink href="#reservation" variant="secondary">
              空き状況を確認する
            </ButtonLink>
          </div>
        </div>
        <div
          className="min-h-[320px] rounded-md bg-[linear-gradient(135deg,#efe4d5_0%,#efe4d5_42%,#d8c4aa_42%,#d8c4aa_54%,#fbf7ef_54%,#fbf7ef_100%)] p-6 shadow-soft"
          role="img"
          aria-label="店舗周辺地図のプレースホルダー"
        >
          <div className="flex h-full min-h-[272px] items-center justify-center rounded-md border border-dashed border-cocoa/30 bg-white/35 text-center">
            <div>
              <p className="font-serif text-3xl font-semibold text-espresso">LUMINA</p>
              <p className="mt-2 text-sm text-cocoa">Map placeholder</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
