import Image from "next/image";
import { ButtonLink } from "./ButtonLink";

export function Hero() {
  return (
    <section id="top" className="section-shell pt-28 sm:pt-32">
      <div className="grid min-h-[calc(100vh-7rem)] items-center gap-12 py-10 lg:grid-cols-[0.92fr_1fr] lg:py-14">
        <div>
          <p className="eyebrow">Omotesando Natural Luxury</p>
          <h1 className="mt-5 font-serif text-5xl font-semibold leading-[1.02] text-espresso sm:text-7xl lg:text-8xl">
            LUMINA
            <span className="block text-3xl text-cocoa sm:text-5xl lg:text-6xl">
              Hair Salon
            </span>
          </h1>
          <p className="jp-copy mt-7 max-w-xl text-base leading-8 text-cocoa sm:text-lg sm:leading-9">
            肩の力を抜いて過ごせる上質な空間で、透明感と扱いやすさを両立。
            丁寧なカウンセリングから、毎日に寄り添うヘアデザインをご提案します。
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#reservation">Webで予約する</ButtonLink>
            <ButtonLink href="#services" variant="secondary">
              メニューを見る
            </ButtonLink>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md pb-8 lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-full shadow-soft">
            <Image
              src="https://images.unsplash.com/photo-1750263147685-1bee1cdb8c44?auto=format&fit=crop&w=1400&q=82"
              alt="自然光が差し込む上品な美容院の店内"
              fill
              priority
              sizes="(min-width: 1024px) 48vw, 90vw"
              className="object-cover object-[50%_62%] lg:object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/26 via-transparent to-white/10" />
          </div>
          <div className="absolute bottom-0 left-5 right-5 rounded-md border border-white/70 bg-white/82 p-5 shadow-soft backdrop-blur">
            <p className="font-serif text-2xl font-semibold text-espresso">
              New client coupon
            </p>
            <p className="jp-copy mt-2 text-sm leading-7 text-cocoa">
              初回カット + 透明感カラー 20%OFF。平日限定の静かな時間もご用意しています。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
