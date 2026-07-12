// ============================================================
//  main.js
//  Point d'entrée : c'est le tout dernier fichier chargé.
//  Il "monte" l'application React dans la <div id="root">.
// ============================================================

(function (Bidou) {
  const html = Bidou.html;
  const App = Bidou.App;

  const conteneur = document.getElementById("root");
  const racine = ReactDOM.createRoot(conteneur);
  racine.render(html`<${App} />`);
})(window.Bidou);
