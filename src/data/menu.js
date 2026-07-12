// ============================================================
//  data/menu.js
//  TOUTES les données de la carte sont centralisées ici.
//  Pour modifier un prix ou un plat, tu ne touches qu'à CE fichier :
//  le reste du site s'adapte automatiquement.
//
//  Prix relevés sur l'ardoise du restaurant "Le Bidou".
//  (Quelques intitulés manuscrits étaient difficiles à lire —
//   vérifie/corrige librement, tout est éditable ici.)
// ============================================================

(function (Bidou) {
  Bidou.menu = {
    entrees: {
      titre: "Entrées",
      sousTitre: "Pour bien commencer",
      plats: [
        { nom: "Foie gras maison", prix: "18 €" },
        { nom: "Duo de saveurs, œuf mayonnaise", prix: "12 €" },
        { nom: "Terrine de campagne maison", prix: "9 €" },
        { nom: "Piperade basque, œuf poché", prix: "12 €" },
        { nom: "Tomates anciennes, burrata", prix: "12 €" },
        { nom: "Salade de gésiers de volaille", prix: "9 €" },
      ],
    },

    plats: {
      titre: "Plats",
      sousTitre: "Les grandes assiettes du bistrot",
      plats: [
        { nom: "Entrecôte d'Argentine, galette de pomme de terre", prix: "26,50 €" },
        { nom: "Côte de veau, sauce champignons, purée", prix: "29,50 €" },
        { nom: "Escalope normande, sauce échalote, purée / tagliatelles", prix: "21 €" },
        { nom: "Tartare de bœuf, frites, salade", prix: "21 €" },
        { nom: "Brochette de poulet au curry, riz", prix: "19 €" },
        { nom: "Parmentier de canard, salade", prix: "19 €" },
        { nom: "Pluma ibérique, pommes de terre sautées persillées", prix: "19,50 €" },
        { nom: "Tigre qui pleure, riz ou oignons", prix: "28 €" },
        { nom: "Pavé de saumon, haricots verts", prix: "22 €" },
      ],
    },

    desserts: {
      titre: "Desserts",
      sousTitre: "La touche sucrée",
      plats: [
        { nom: "Cascade de fruits rouges", prix: "9 €" },
        { nom: "Paris-Brest maison", prix: "12 €" },
        { nom: "Profiteroles, glace vanille, caramel beurre salé", prix: "10 €" },
        { nom: "Café gourmand", prix: "8 €" },
        { nom: "Tarte au citron", prix: "12 €" },
        { nom: "Moelleux au chocolat, sauce anglaise", prix: "9,50 €" },
      ],
    },

    boissons: {
      titre: "Boissons",
      sousTitre: "Sodas & boissons gazeuses",
      plats: [
        { nom: "Perrier 33cl", prix: "4,50 €" },
        { nom: "Coca-Cola 33cl", prix: "4.50 €" },
        { nom: "Coca-Cola Zéro 33cl", prix: "4,50 €" },
        { nom: "Orangina 33cl", prix: "4,50 €" },
        { nom: "Sprite 33cl", prix: "4,50 €" },
        { nom: "Schweppes Agrumes 33cl", prix: "4,50 €" },
        { nom: "Ice Tea pêche 33cl", prix: "4,50 €" },
      ],
    },
  };
})(window.Bidou);
