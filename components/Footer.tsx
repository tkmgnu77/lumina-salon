export function Footer() {
  return (
    <footer className="border-t border-cocoa/10 py-10">
      <div className="section-shell flex flex-col gap-5 text-sm text-cocoa sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-serif text-2xl font-bold text-espresso">LUMINA</p>
          <p className="mt-1">Hair Salon / Omotesando</p>
          <p className="mt-3 max-w-xl text-xs leading-6 text-cocoa/70">
            Photos from Unsplash. Credits appreciated: SumUp, Vinicius Amano,
            Baylee Gramling, Aditya Sethia, Tani Olorunyomi, Amir Kh.
          </p>
        </div>
        <p>&copy; 2026 LUMINA Hair Salon. Portfolio sample.</p>
      </div>
    </footer>
  );
}
