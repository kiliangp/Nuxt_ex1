# El col·leccionista digital — Receptes (TheMealDB)

Aplicació Nuxt que permet cercar receptes, explorar-les per categoria, consultar-ne els detalls i guardar-les com a favorites.

## Temàtica i API

- **Temàtica:** receptes de cuina.
- **API:** [TheMealDB](https://www.themealdb.com/api.php) (gratuïta, sense clau necessària per les consultes utilitzades).
  - `GET /categories.php` — llista de categories.
  - `GET /search.php?s=` — cerca de receptes pel nom.
  - `GET /filter.php?c=` — receptes filtrades per categoria.
  - `GET /lookup.php?i=` — detall d'una recepta pel seu identificador.

## Instal·lació i execució

```bash
npm install
npm run dev
```

Obre `http://localhost:3000`.

## Estructura de carpetes

- `app/pages/` — pàgines i rutes (Home, Search, Favorites, Item detail). Cada fitxer genera automàticament la seva ruta.
- `app/layouts/default.vue` — menú de navegació comú a totes les pàgines.
- `app/components/` — `ItemCard.vue` (targeta d'una recepta, reutilitzada a Search, Favorites i Category) i `SearchBar.vue` (input de cerca).
- `app/services/communicationManager.js` — totes les peticions HTTP a l'API, fetes amb Axios.
- `app/composables/` — `useSearch.js` (lògica de la cerca) i `useItem.js` (consulta del detall amb `useAsyncData`).
- `app/stores/favoritesStore.js` — estat global dels favorits amb Pinia.

## Responsabilitats

- **CommunicationManager:** és l'únic lloc que sap com parlar amb TheMealDB (URL base, paràmetres, endpoints). Les pàgines i composables no fan mai `axios.get` directament; sempre passen per aquí.
- **Composables:** encapsulen l'estat reactiu (`loading`, `error`, resultats) i criden el CommunicationManager. Així les pàgines només s'encarreguen de mostrar la interfície.
- **Pinia (`favoritesStore`):** manté la llista de favorits compartida entre totes les pàgines (Home, Search, Favorites, Item detail), evita duplicats i la guarda a `localStorage` perquè no es perdi en recarregar el navegador.

## useAsyncData()

S'utilitza a:
- `app/pages/index.vue`, per carregar la llista de categories en carregar la pàgina.
- `app/composables/useItem.js`, usat des de `app/pages/item/[id].vue` (detall d'una recepta).

Aquestes pàgines depenen d'un paràmetre de la URL (o no en depenen gens) i volen tenir contingut carregat des del primer render, fins i tot si s'obre directament l'enllaç. `useAsyncData()` permet que Nuxt faci la petició al servidor (SSR) i enviï les dades ja resoltes al navegador, evitant repetir la crida durant la hidratació.

A `search.vue` **no** s'utilitza `useAsyncData()`, perquè la cerca depèn d'una acció de l'usuari (escriure i prémer el botó), no de la càrrega inicial de la pàgina.
