# Les règles du site

Nos visiteurs ont tous les âges, et certains utilisent un lecteur d’écran. Ces règles valent pour
chaque page, ancienne ou nouvelle.

## Écriture

- Une espace insécable précède les deux-points, le point-virgule, le point d’exclamation, le point
  d’interrogation et le signe de l’euro. Elle se place aussi à l’intérieur des guillemets.
- Un montant a toujours deux décimales, comme «&nbsp;12,50&nbsp;€&nbsp;».
- Une date s’écrit en toutes lettres, avec le jour de la semaine, comme «&nbsp;samedi 2 janvier
  2027&nbsp;». Le premier du mois s’écrit «&nbsp;1er&nbsp;», comme «&nbsp;vendredi 1er janvier
  2027&nbsp;».
- Une date est dans un élément `<time>`, avec son attribut `datetime`, comme `2027-01-01`. Le jour
  est celui de Paris.
- Un nom s’accorde avec son nombre. En français, zéro et un sont au singulier&nbsp;: «&nbsp;0 outil
  trouvé&nbsp;», «&nbsp;1 outil trouvé&nbsp;», «&nbsp;2 outils trouvés&nbsp;».

## Recherche et listes

- Le site fonctionne sans JavaScript.
- Une recherche est un formulaire envoyé en `GET`, pour que l’on puisse partager son adresse. Son
  champ est de type `search` et garde ce qui a été tapé.
- Une recherche ignore les majuscules et les accents&nbsp;: «&nbsp;echelle&nbsp;» trouve
  «&nbsp;Échelle double&nbsp;».
- Le nombre de résultats s’affiche au-dessus de la liste, dans un élément `role="status"`, comme
  «&nbsp;2 outils trouvés&nbsp;».

## Formulaires

- Chaque champ a une étiquette visible, dans un élément `<label>` relié au champ.
- Une saisie refusée renvoie la page avec le code 422 et garde ce qui a été tapé. Le message est
  dans un élément `role="alert"`. Le champ porte `aria-invalid="true"`, et son `aria-describedby`
  désigne le message.
- Un texte libre a 300 caractères au plus. La limite est écrite près du champ, et le
  `aria-describedby` du champ la désigne, qu’il y ait une erreur ou non. Un texte plus long est
  refusé, jamais coupé.
- Une saisie acceptée renvoie vers une page (code 303), qui la confirme dans un élément
  `role="status"`.

## Vie privée et sécurité

- Le nom d’un visiteur n’apparaît jamais sur une page publique.
- Ce qu’un visiteur tape s’affiche tel quel, jamais comme du HTML.

## Code

- Le code et ses commentaires sont en anglais, les textes des pages en français.
- Un changement vient avec ses tests. `npm run lint` et `npm test` passent.
- Une nouvelle dépendance doit être vraiment nécessaire.
