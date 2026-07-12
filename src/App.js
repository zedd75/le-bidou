// ============================================================
//  App.js
//  Le "chef d'orchestre" de l'application.
//  - Il retient quel onglet est actif (useState).
//  - Il affiche la bonne page/section selon cet onglet.
//  - Il assemble Navbar (haut) + contenu + Footer (bas).
// ============================================================

(function (Bidou) {
  const html = Bidou.html;
  const { useState } = Bidou;

  const Navbar = Bidou.Navbar;
  const Footer = Bidou.Footer;
  const Accueil = Bidou.Accueil;
  const MenuSection = Bidou.MenuSection;

  Bidou.App = function App() {
    // "accueil" est l'onglet affiché au premier chargement.
    const [onglet, setOnglet] = useState("accueil");

    // Quand on change d'onglet, on remonte aussi en haut de page.
    function naviguer(cle) {
      setOnglet(cle);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    // On choisit quoi afficher au centre selon l'onglet actif.
    function contenu() {
      if (onglet === "accueil") {
        return html`<${Accueil} />`;
      }
      // Tous les autres onglets sont des catégories de la carte :
      // on réutilise le MÊME composant MenuSection avec les bonnes données.
      const categorie = Bidou.menu[onglet];
      return html`
        <div class="page page--carte">
          <${MenuSection} categorie=${categorie} />
        </div>
      `;
    }

    return html`
      <div class="app">
        <${Navbar} active=${onglet} onNavigate=${naviguer} />
        <main class="main">${contenu()}</main>
        <${Footer} />
      </div>
    `;
  };
})(window.Bidou);
