document.querySelector('#app').innerHTML = `
<section class="page">
  <section class="hero">
    <div class="hero__inner">
      <p class="eyebrow">Luxury Hair Salon</p>
      <h1>髪に、静かな品格を。</h1>
      <p class="hero__lead">上質な空間と丁寧なカウンセリングで、一人ひとりの美しさを引き出すプライベートサロン。</p>
      <a href="#reserve" class="button">24時間Web予約はこちら</a>
    </div>
  </section>

  <section class="services">
    <div class="container">
      <p class="eyebrow">SERVICES</p>
      <h2>サービス紹介</h2>
      <div class="card-grid">
        <div class="card">
          <h3>カット</h3>
          <p>骨格や髪質、日常のスタイリングまで考えた、再現性の高い上質なカット。</p>
        </div>
        <div class="card">
          <h3>カラー</h3>
          <p>肌映りと質感にこだわり、艶と奥行きのある洗練された色味をご提案。</p>
        </div>
        <div class="card">
          <h3>ヘアケア</h3>
          <p>髪と頭皮の状態に合わせた集中ケアで、しなやかで美しい髪へ導きます。</p>
        </div>
      </div>
    </div>
  </section>

  <section class="reviews">
    <div class="container">
      <p class="eyebrow">REVIEWS</p>
      <h2>お客様の声</h2>
      <p>「毎朝のセットが楽になりました」 - 30代 女性</p>
    </div>
  </section>

  <section class="info">
    <div class="container info__grid">
      <div>
        <p class="eyebrow">SALON INFO</p>
        <h2>店舗情報</h2>
        <p>Salon Lumiere</p>
        <p>〒107-0062 東京都港区南青山 3-1-1</p>
        <p>営業時間 10:00 - 20:00 / 火曜定休</p>
        <a id="reserve" href="tel:0312345678" class="button button--light">電話で予約</a>
      </div>
      <div class="info__image"></div>
    </div>
  </section>

  <footer class="footer">© 2026 Salon Lumiere</footer>
</section>
`
