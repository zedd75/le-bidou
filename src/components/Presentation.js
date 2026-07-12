// ============================================================
//  components/Presentation.js
//  Les 2/3 paragraphes qui présentent l'univers du restaurant
//  au client qui découvre l'adresse.
// ============================================================

(function (Bidou) {
  const html = Bidou.html;

  Bidou.Presentation = function Presentation() {
    return html`
      <section class="presentation">
        <div class="presentation__frame">
          <h2 class="section-title">Notre maison</h2>
          <div class="section-title__ornament" aria-hidden="true"></div>

          <p>
            Poussez la porte du <strong>Bidou</strong> et laissez-vous envelopper par
            l'atmosphère feutrée d'un bistrot parisien d'autrefois. Boiseries chaleureuses,
            banquettes de cuir patiné et lignes géométriques Art déco composent un décor
            où l'on prend le temps de bien manger.
          </p>

          <p>
            En cuisine, on cultive une <strong>tradition sans détour</strong> : de beaux
            produits, des cuissons justes et des assiettes généreuses. Du foie gras maison
            à l'entrecôte d'Argentine, chaque plat rend hommage à la cuisine française
            que l'on aime partager en famille ou entre amis.
          </p>

          <p>
            Le midi comme le soir, <strong>Le Bidou</strong> vous accueille pour un repas
            simple et sincère. Installez-vous sur les banquettes, laissez la lumière dorée
            jouer sur le bois… et découvrez notre carte, une catégorie après l'autre.
          </p>
        </div>
      </section>
    `;
  };
})(window.Bidou);
