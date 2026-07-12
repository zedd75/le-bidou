// ============================================================
//  components/MenuSection.js
//  Affiche UNE catégorie de la carte (entrées, plats, ...).
//  Composant réutilisable : on lui passe une "categorie"
//  (un objet issu de data/menu.js) et il se charge du reste.
//  C'est lui qui est réutilisé pour les 4 onglets de la carte.
// ============================================================

(function (Bidou) {
  const html = Bidou.html;
  const MenuItem = Bidou.MenuItem;

  Bidou.MenuSection = function MenuSection({ categorie }) {
    return html`
      <section class="menu-section">
        <div class="menu-section__frame">
          <header class="menu-section__head">
            <h2 class="section-title">${categorie.titre}</h2>
            <div class="section-title__ornament" aria-hidden="true"></div>
            <p class="menu-section__subtitle">${categorie.sousTitre}</p>
          </header>

          <ul class="menu-list">
            ${categorie.plats.map(
              (plat, index) => html`
                <${MenuItem} key=${index} nom=${plat.nom} prix=${plat.prix} />
              `
            )}
          </ul>
        </div>
      </section>
    `;
  };
})(window.Bidou);
