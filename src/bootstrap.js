// ============================================================
//  bootstrap.js
//  Prépare les outils partagés par tous les fichiers.
//  On crée un "espace de nom" global unique : window.Bidou
//  pour éviter de polluer la page avec plein de variables.
// ============================================================

window.Bidou = window.Bidou || {};

// Petit adaptateur : React attend `className`/`htmlFor`, mais on préfère
// écrire `class`/`for` (comme en HTML) dans nos composants. Cette fonction
// fait la traduction avant de passer la main à React.
function creerElement(type, props, ...enfants) {
  if (props) {
    if ("class" in props) {
      props.className = props.class;
      delete props.class;
    }
    if ("for" in props) {
      props.htmlFor = props.for;
      delete props.for;
    }
  }
  return React.createElement(type, props, ...enfants);
}

// htm transforme les templates `html`...`` en éléments React,
// ce qui nous donne une syntaxe très proche du JSX sans build.
window.Bidou.html = htm.bind(creerElement);

// Raccourcis pratiques réutilisés partout.
window.Bidou.useState = React.useState;
