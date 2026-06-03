Q1.1

dataProvider c'est l'interface entre le client et l'API . C’est là que vous écrivez les appels API pour récupérer et enregistrer des données.

Q1.2
La requête HTTP est : GET http://localhost:3002/employes?_end=5&_order=ASC&_sort=id&_start=0

Q2.1

L'action à déclencher lorsque l'utilisateur clique sur une ligne.

Q2.2

quand on change le perPage en 2 , l'interface reste le meme (le filtre par page reste a 5).

Q3.1

quand on essaie de creer un employer sans prenom , l'interface nous renvoi cette erreur : The form is not valid. Please check for errors , avec le mot "required" en dessous du champ prenom.

Q3.2

quand on essaie de creer un employer avec un salaire inferieur a 500 , l'interface nous renvoi cette erreur : The form is not valid. Please check for errors , avec le phrase "Must be at least 1500" en dessous du champ prenom.

Q4.1

La méthode HTTP utilisée lors de la sauvegarde d'une modification est la méthode **PUT**.

Q4.2

`useRecordContext()` est disponible uniquement à l'intérieur d'un composant qui fournit un contexte d'enregistrement (RecordContext). C'est le cas à l'intérieur des vues détaillées comme `<Edit>` ou `<Show>`, ou à l'intérieur d'une liste qui itère sur des éléments comme `<Datagrid>` (où chaque ligne dispose de son propre contexte d'enregistrement).

Si l'enregistrement n'est pas encore chargé (par exemple, le temps que la requête HTTP se termine), le hook retourne `undefined`. C'est pourquoi il faut toujours vérifier son existence avant de l'utiliser (ex: `record ? record.firstname : ''`).

Q5.1

- **`SimpleShowLayout`** : Affiche tous les champs (TextField, EmailField, etc.) les uns à la suite des autres, empilés verticalement sur une seule page. 
- **`TabbedShowLayout`** : Permet d'organiser l'affichage en répartissant les champs dans différents onglets (Tabs). C'est très utile lorsqu'un enregistrement possède beaucoup de données et qu'on souhaite regrouper ces informations par catégorie pour ne pas surcharger l'écran.
