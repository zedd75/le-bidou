// ============================================================
//  components/MenuItem.js
//  Une seule ligne de la carte : le nom d'un plat à gauche,
//  une ligne de points, et le prix à droite.
//  C'est la plus petite brique réutilisable du menu.
// ============================================================

(function (Bidou) {
  const html = Bidou.html;

  Bidou.MenuItem = function MenuItem({ nom, prix }) {
    return html`
      <li class="menu-item">
        <span class="menu-item__name">${nom}</span>
        <span class="menu-item__dots" aria-hidden="true"></span>
        <span class="menu-item__price">${prix}</span>
      </li>
    `;
  };
})(window.Bidou);
