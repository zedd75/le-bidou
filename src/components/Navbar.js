// ============================================================
//  components/Navbar.js
//  Le bandeau du haut : logo + les "onglets" de navigation.
//  Reçoit en props :
//    - active       : la clé de l'onglet actuellement affiché
//    - onNavigate   : fonction appelée quand on clique un onglet
// ============================================================

(function (Bidou) {
  const html = Bidou.html;

  // La liste des onglets. Ajouter/retirer un onglet = éditer ce tableau.
  const ONGLETS = [
    { cle: "accueil", label: "Accueil" },
    { cle: "entrees", label: "Entrées" },
    { cle: "plats", label: "Plats" },
    { cle: "desserts", label: "Desserts" },
    { cle: "boissons", label: "Boissons" },
  ];

  Bidou.Navbar = function Navbar({ active, onNavigate }) {
    return html`
      <header class="navbar">
        <div class="navbar__inner">
          <button
            class="brand"
            onClick=${() => onNavigate("accueil")}
            aria-label="Retour à l'accueil"
          >
            <span class="brand__line">Le</span>
            <span class="brand__name">Bidou</span>
          </button>

          <nav class="tabs" aria-label="Navigation principale">
            ${ONGLETS.map(
              (onglet) => html`
                <button
                  key=${onglet.cle}
                  class=${"tab" + (active === onglet.cle ? " tab--active" : "")}
                  onClick=${() => onNavigate(onglet.cle)}
                  aria-current=${active === onglet.cle ? "page" : undefined}
                >
                  ${onglet.label}
                </button>
              `
            )}
          </nav>
        </div>
      </header>
    `;
  };
})(window.Bidou);
