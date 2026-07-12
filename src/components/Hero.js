// ============================================================
//  components/Hero.js
//  La grande bannière d'ouverture de la page d'accueil,
//  avec le motif "soleil" Art déco et le nom du restaurant.
// ============================================================

(function (Bidou) {
  const html = Bidou.html;

  Bidou.Hero = function Hero() {
    return html`
      <section class="hero">
        <div class="hero__sunburst" aria-hidden="true"></div>
        <div class="hero__content">
          <p class="hero__eyebrow">Paris · Bistrot traditionnel</p>
          <h1 class="hero__title">Le Bidou</h1>
          <div class="hero__rule" aria-hidden="true"></div>
          <p class="hero__tagline">
            Cuisine française généreuse, dans un écrin Art déco de bois et de cuir.
          </p>
        </div>
      </section>
    `;
  };
})(window.Bidou);
