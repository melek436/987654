# Architecture et design

## Produit
Interface web responsive en arabe et en RTL pour explorer une démonstration fictive d’administration de portefeuilles, de registre comptable et de paris sportifs en dinars tunisiens. Il s’agit d’un aperçu frontend, sans connexion au moteur Node fourni, ni identité, ni service externe, ni transactions réelles.

## Design
- **Mouvement :** tableau de données contemporain inspiré des consoles fintech et sportives nocturnes, direction « Minuit sportif » validée.
- **Principes :** densité maîtrisée, chiffres lisibles, navigation droite cohérente avec l’arabe, distinction claire entre état et action.
- **Couleurs :** fond encre charbon et surfaces gris-vert profondes pour la lecture prolongée ; jade pour les repères actifs et états favorables ; ambre discret pour l’avertissement de démonstration et les attentions ; rouge sourd pour les pertes ou états bloqués.
- **Layout :** rail de navigation RTL à droite sur grand écran, zone de travail large en deux colonnes qui s’empilent sur mobile, barre d’action et bandeau de démo visibles.
- **Motifs :** marque typographique Arou-x avec sceau circulaire, petits points d’état et ligne de courbe fine dans le panneau de tendance.
- **Interactions :** retour immédiat et non ambigu aux changements d’onglet, recherche et filtres réellement appliqués aux données de démonstration, détail d’une ligne sur sélection. Toute action de fonds reste explicitement simulée.
- **Animation :** transitions sobres de 160–220 ms, apparition progressive légère des cartes, aucun clignotement ni animation continue distrayante.
- **Typographie :** Noto Sans Arabic pour l’interface, fallbacks système sans-serif ; chiffres tabulaires pour montants et horodatages. Titres compacts, montants saillants.
- **Essence de marque :** console de gestion sportive et financière qui rend les flux fictifs observables et vérifiables ; précise, posée, lisible.
- **Voix :** concise, factuelle et en arabe. Exemples : « نظرة عامة على العمليات » ; « بيانات تجريبية — لا توجد معاملات حقيقية ».
- **Logo :** mot Arou-x (balance/registres) assorti d’un monogramme géométrique à deux traits, évocation d’un livre comptable.
- **Couleur signature :** jade profond `#35D0A0`.

## Architecture technique
- Starter géré `web-db-user` (React, TypeScript, Vite, Express/tRPC disponible), port 3000 et serveur déclaré.
- La page `/` rend un tableau de bord React autonome. Aucune procédure serveur, base de données, authentification ou API n’est appelée dans cette démonstration.
- Données locales déterministes dans la page ; recherche, navigation, statut et export CSV agissent sur les échantillons visibles.
- Feuille de style personnalisée responsive, direction RTL au niveau document, icônes Lucide React.
- Les routes source sont maintenues dans `public/manus-routes.json`.
