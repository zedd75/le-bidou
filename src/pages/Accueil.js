// ============================================================
//  pages/Accueil.js
//  La page principale : c'est la vitrine du restaurant.
//  Elle assemble simplement le Hero + la Présentation.
//  (Une "page" = un assemblage de composants.)
// ============================================================

(function (Bidou) {
  const html = Bidou.html;
  const Hero = Bidou.Hero;
  const Presentation = Bidou.Presentation;

  Bidou.Accueil = function Accueil() {
    return html`
      <div class="page page--accueil">
        <${Hero} />
        <${Presentation} />
      </div>
    `;
  };
})(window.Bidou);
