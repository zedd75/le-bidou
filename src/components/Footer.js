// ============================================================
//  components/Footer.js
//  Le bas de page : coordonnées, horaires, clin d'œil Art déco.
// ============================================================

(function (Bidou) {
  const html = Bidou.html;

  Bidou.Footer = function Footer() {
    return html`
      <footer class="footer">
        <div class="footer__ornament" aria-hidden="true"></div>
        <div class="footer__cols">
          <div class="footer__col">
            <h3>Le Bidou</h3>
            <p>Bistrot traditionnel</p>
            <p>Paris</p>
          </div>
          <div class="footer__col">
            <h3>Horaires</h3>
            <p>Du mardi au samedi</p>
            <p>12h – 14h30 · 19h – 22h30</p>
          </div>
          <div class="footer__col">
            <h3>Réservation</h3>
            <p>01 23 45 67 89</p>
            <p>bonjour@lebidou.fr</p>
          </div>
        </div>
        <p class="footer__legal">© ${new Date().getFullYear()} Le Bidou — Tous droits réservés</p>
      </footer>
    `;
  };
})(window.Bidou);
