import { ButtonLink } from "./ButtonLink";

export function Reservation() {
  return (
    <section id="reservation" className="py-20 sm:py-28">
      <div className="section-shell">
        <div className="relative overflow-hidden rounded-md bg-espresso px-6 py-12 text-center text-white shadow-soft sm:px-10 sm:py-16">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(216,196,170,0.28),transparent_22rem),linear-gradient(135deg,transparent,rgba(255,255,255,0.06))]" />
          <div className="relative">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-sand">
            Reservation
          </p>
          <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight sm:text-5xl">
            次のきれいを、LINEでかんたん予約。
          </h2>
          <p className="jp-copy mx-auto mt-5 max-w-2xl text-sm leading-8 text-ivory/85 sm:text-base">
            メニューに迷う方は、カウンセリング予約からどうぞ。髪の状態と理想の雰囲気を伺い、初回限定特典を含めた最適なプランをご案内します。
          </p>
          <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <ButtonLink href="https://line.me/R/ti/p/@lumina-salon" className="bg-ivory text-espresso hover:bg-linen">
              LINEで空き状況を確認する
            </ButtonLink>
            <ButtonLink
              href="mailto:reservation@example.com"
              variant="secondary"
              className="border-sand bg-sand text-espresso hover:border-ivory hover:bg-ivory"
            >
              施術内容を相談する
            </ButtonLink>
          </div>
          <p className="mt-5 text-xs font-bold tracking-[0.08em] text-sand">
            24時間受付中 / 初回20%OFF / 完全予約制
          </p>
          </div>
        </div>
      </div>
    </section>
  );
}
