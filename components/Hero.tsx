import { ButtonLink } from "./ButtonLink";

const trustItems = ["初回20%OFF", "完全予約制", "駅徒歩3分"];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-24 sm:pt-28">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_12%_18%,rgba(201,145,132,0.18),transparent_24rem),linear-gradient(135deg,#fbf7ef_0%,#f4eadc_46%,#efe1cf_100%)]" />
      <div className="section-shell">
        <div className="grid min-h-[calc(100vh-6rem)] items-center gap-10 py-10 lg:grid-cols-[0.98fr_1.02fr] lg:gap-14 lg:py-12">
          <div className="relative z-10">
            <p className="eyebrow">Private Hair Salon in Omotesando</p>
            <h1 className="mt-5 font-serif text-4xl font-semibold leading-[1.12] text-espresso sm:text-5xl lg:text-6xl">
              <span className="block whitespace-nowrap">透明感をまとう、</span>
              <span className="block">上品な髪へ。</span>
              <span className="mt-4 block text-3xl text-cocoa sm:text-4xl lg:text-5xl">
                LUMINA Hair Salon
              </span>
          </h1>
            <p className="jp-copy mt-7 max-w-xl text-base leading-8 text-cocoa sm:text-lg sm:leading-9">
              髪質・骨格・肌色に寄り添い、毎日きれいが続くヘアへ。
              静かなプライベート空間で、あなたらしさが自然に引き立つスタイルをご提案します。
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <div>
                <ButtonLink href="#reservation" className="w-full sm:w-auto">
                  LINEで予約する
                </ButtonLink>
                <p className="mt-2 text-center text-xs font-bold text-cocoa/70 sm:text-left">
                  24時間受付中 / 初回限定特典あり
                </p>
              </div>
              <div>
                <ButtonLink href="#services" variant="secondary" className="w-full sm:w-auto">
                  メニューを見る
                </ButtonLink>
                <p className="mt-2 text-center text-xs font-bold text-cocoa/70 sm:text-left">
                  料金と施術時間を確認
                </p>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-2 sm:max-w-xl sm:gap-3">
              {trustItems.map((item) => (
                <div
                  key={item}
                  className="whitespace-nowrap rounded-full border border-cocoa/12 bg-white/56 px-3 py-2 text-center text-[11px] font-bold text-cocoa shadow-[0_10px_30px_rgba(63,48,40,0.06)] sm:text-xs"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md pb-12 lg:max-w-none">
            <div
              className="relative aspect-[4/5] overflow-hidden rounded-t-[44%] rounded-b-md border border-white/70 bg-[linear-gradient(145deg,#f9efe3_0%,#d7bea3_38%,#8c6c58_100%)] shadow-soft"
              aria-label="自然光が差し込む上品な美容院内観のイメージ"
              role="img"
            >
              <div className="absolute inset-x-[12%] top-[8%] h-[76%] rounded-t-full bg-[linear-gradient(105deg,rgba(255,255,255,0.78),rgba(255,255,255,0.2)_42%,rgba(92,69,55,0.18))]" />
              <div className="absolute left-[12%] top-[16%] h-[70%] w-[21%] rounded-t-full bg-[linear-gradient(90deg,rgba(255,255,255,0.86),rgba(231,211,188,0.65))]" />
              <div className="absolute right-[13%] top-[17%] h-[43%] w-[30%] rounded-t-full border border-white/55 bg-[linear-gradient(160deg,rgba(255,255,255,0.62),rgba(111,86,68,0.28))] shadow-[0_0_40px_rgba(255,255,255,0.28)]" />
              <div className="absolute bottom-[26%] left-[22%] right-[10%] h-[9%] rounded-sm bg-[linear-gradient(90deg,#b28f72,#f4dfc8_46%,#8b6b55)] shadow-[0_16px_34px_rgba(63,48,40,0.22)]" />
              <div className="absolute bottom-[12%] left-[43%] h-[23%] w-[22%] rounded-t-[42%] bg-[linear-gradient(145deg,#ede0d1,#9b8069)] shadow-[0_20px_40px_rgba(63,48,40,0.22)]" />
              <div className="absolute bottom-[7%] left-[47%] h-[11%] w-[4%] rounded-full bg-cocoa/55" />
              <div className="absolute bottom-[4%] left-[36%] h-[2%] w-[27%] rounded-full bg-espresso/30" />
              <div className="absolute left-[8%] top-[35%] h-[35%] w-[22%] rounded-full bg-[radial-gradient(circle,rgba(123,138,120,0.78),rgba(123,138,120,0.18)_68%,transparent_69%)] blur-[0.2px]" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.16),transparent_40%,rgba(63,48,40,0.18))]" />
            </div>
            <div className="absolute bottom-0 left-5 right-5 rounded-md border border-white/70 bg-white/86 p-5 shadow-soft backdrop-blur">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-serif text-2xl font-semibold text-espresso">
                    初回20%OFF
                  </p>
                  <p className="jp-copy mt-2 text-sm leading-7 text-cocoa">
                    カット + 透明感カラーの人気セットに適用。LINE予約でスムーズにご案内します。
                  </p>
                </div>
                <span className="rounded-full bg-blush/18 px-3 py-1 text-xs font-bold text-espresso">
                  New
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
