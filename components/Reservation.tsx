import { ButtonLink } from "./ButtonLink";

export function Reservation() {
  return (
    <section id="reservation" className="py-20 sm:py-28">
      <div className="section-shell">
        <div className="rounded-md bg-espresso px-6 py-12 text-center text-white shadow-soft sm:px-10 sm:py-16">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-sand">
            Reservation
          </p>
          <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight sm:text-5xl">
            きれいになる時間を、今日決める。
          </h2>
          <p className="jp-copy mx-auto mt-5 max-w-2xl text-sm leading-8 text-ivory/85 sm:text-base">
            メニューに迷う方は、カウンセリング予約からどうぞ。髪の状態と理想の雰囲気を伺い、当日の最適なプランをご案内します。
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink href="tel:0312345678" className="bg-ivory text-espresso hover:bg-linen">
              電話で予約する
            </ButtonLink>
            <ButtonLink
              href="mailto:reservation@example.com"
              variant="secondary"
              className="border-sand bg-sand text-espresso hover:border-ivory hover:bg-ivory"
            >
              メールで相談する
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
