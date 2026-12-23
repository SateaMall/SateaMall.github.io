# Portfolio de Mohamad Satea ALMALLOUHI

Mon portfolio d'ingénieur logiciel : une seule page, bilingue (français sur `/`, anglais sur `/en/`), qui rassemble mes projets, mon parcours, mes compétences et mes CV.

Site : https://sateamall.github.io

## Contenu de la page

- **En-tête** : résumé, disponibilité, liens directs vers LetMeLens et vers les CV en français et en anglais.
- **Projets** : quatre projets principaux (LetMeLens, son assistant IA, l'Observatoire statistique des fake news, la détection de fake news par machine learning), chacun avec une capture ou un graphique, ses chiffres clés, ses technologies et ses liens, puis une liste compacte d'autres projets.
- **Parcours, compétences, engagements et contact.**
- **Assistant IA** : un panneau de discussion qui transmet les questions du visiteur à un agent Microsoft Foundry (modèle GPT sur Azure, recherche dans des documents). Le chatbot de LetMeLens est distinct et reste auto-hébergé.

## Choix techniques

- [Astro](https://astro.build) 7 et TypeScript, sortie 100 % statique : le site fonctionne sur l'offre gratuite de GitHub Pages, sans serveur, sans base de données et sans secret dans le code.
- Routage i18n d'Astro : tous les textes sont dans `src/i18n/fr.ts` et `src/i18n/en.ts`, la mise en page est commune aux deux langues.
- CSS sans framework, intégré à la page au moment de la construction. Polices Archivo et Source Serif 4 servies par le site lui-même.
- Très peu de JavaScript : seul le script de l'assistant, téléchargé à la première ouverture du panneau.
- Accessibilité : HTML sémantique, lien d'évitement, navigation au clavier, panneau de l'assistant dans un élément `<dialog>`, `prefers-reduced-motion` respecté, mode sombre selon `prefers-color-scheme`.
- Référencement : titre et description par langue, URL canonique, balises Open Graph, liens `hreflang` entre les deux versions, plan du site généré par `@astrojs/sitemap`.
- Aucun cookie ni outil de statistiques.

## Structure

```
src/
  components/   Portfolio.astro (la page), Exhibit.astro (un projet principal),
                ChatWidget.astro (bouton et panneau de l'assistant), Icon.astro
  i18n/         fr.ts et en.ts (tous les textes), typography.ts (espaces insécables, apostrophes)
  layouts/      Base.astro (balises <head> et référencement)
  pages/        index.astro (FR), en/index.astro (EN), 404.astro
  scripts/      chat.ts (appel de l'API et lecture du flux de réponse)
  styles/       global.css
  config.ts     interrupteur et adresse de l'assistant IA
public/         images, CV, image de partage, favicons
.github/workflows/deploy.yml   construction et publication sur GitHub Pages
```

## Lancer le site en local

Il faut Node.js 22.23.4 ou plus récent.

```bash
npm install
npm run dev        # http://localhost:4321
```

## Construire

```bash
npm run build      # génère le site dans dist/
npm run preview    # sert dist/ en local pour vérifier la version finale
```

Pendant la construction, les lignes `[portfolio] Fichier manquant : ...` signalent les fichiers encore absents de `public/`.

## Modifier les textes

Tous les textes sont dans deux fichiers à la structure identique :

- `src/i18n/fr.ts` : version française
- `src/i18n/en.ts` : version anglaise

Écrire avec des espaces et des apostrophes normales : les espaces insécables du français (avant « : », « % », dans « 74 000 ») et les apostrophes typographiques sont ajoutées automatiquement par `src/i18n/typography.ts`.

La mise en page est dans `src/components/Portfolio.astro` (la page) et `src/components/Exhibit.astro` (un projet principal). Les styles sont dans `src/styles/global.css`.

## Assistant IA

Le bouton flottant « Une question sur mon parcours ? » et le bouton « Essayer ici » de la carte de l'assistant ouvrent un panneau de discussion. Le panneau appelle une fonction Azure depuis le navigateur du visiteur et affiche la réponse au fil de l'eau, avec un bouton Stop et une limite de 500 caractères par question.

- **Activer ou couper l'assistant** : dans `src/config.ts`, passer `CHAT_ENABLED` à `true` ou `false`, puis reconstruire et publier. Coupé, le bouton flottant et « Essayer ici » disparaissent, le reste de la page ne change pas.
- **Adresse de l'API** : `CHAT_API_URL` dans `src/config.ts` : l'adresse de la fonction Azure `portfolio-chat-satea`, dont le code est dans `portfolio-chat-function/`. Elle est appelée une première fois à l'ouverture du panneau pour réveiller la fonction. Ce n'est pas un secret, mais aucune clé Azure ne doit être ajoutée dans ce dépôt.
- **Côté Azure** : la fonction doit autoriser en CORS l'origine `https://sateamall.github.io`, et `http://localhost:4321` pour les tests en local. Tant qu'une origine n'est pas autorisée, le panneau affiche « L'assistant est indisponible pour le moment. » sans casser la page.
- **Textes de l'interface** : section `chat` de `src/i18n/fr.ts` et `src/i18n/en.ts`. Les réponses du modèle ne sont pas traduites.
- **Code** : `src/components/ChatWidget.astro` (bouton et panneau) et `src/scripts/chat.ts` (appel de l'API et lecture du flux).

## Fichiers à fournir

Tant qu'une capture manque, un cadre neutre « Capture à venir » s'affiche à sa place. Dès que le fichier est déposé au bon endroit, avec exactement ce nom et au format PNG, il apparaît sans autre modification.

| Fichier | Contenu |
| --- | --- |
| `public/cv/CV_ALMALLOUHI_FR.pdf` | CV en français |
| `public/cv/CV_ALMALLOUHI_EN.pdf` | CV en anglais |
| `public/images/letmelens-portfolio.png` | capture d'un portfolio sur LetMeLens |
| `public/images/letmelens-assistant.png` | capture du widget de l'assistant IA |
| `public/images/observatoire.png` | capture de l'Observatoire statistique |
| `public/og-image.png` | image de partage 1200×630 |

Pour les captures : format paysage (environ 16:10), 1600 px de large au maximum, compressées (par exemple avec [Squoosh](https://squoosh.app)) pour garder la page rapide.

Le projet de machine learning n'a pas de capture : ses résultats sont présentés sous forme de graphique dessiné en HTML.

## Déployer sur GitHub Pages

Le site ne contient que des fichiers statiques : il fonctionne avec l'offre gratuite de GitHub Pages, à condition que le dépôt soit public.

**Nom du dépôt.** La configuration actuelle de `astro.config.mjs` (`site: 'https://sateamall.github.io'`, sans `base`) correspond à un dépôt nommé `SateaMall.github.io`, publié à la racine de `https://sateamall.github.io`. Avec un autre nom, GitHub Pages publie le site sous `https://sateamall.github.io/<nom-du-depot>/` : il faut alors ajouter `base: '/<nom-du-depot>'` dans `astro.config.mjs` et adapter les liens internes (images, CV, version anglaise), sinon ils mènent à des pages introuvables.

1. Pousser le projet sur la branche `main` du dépôt GitHub, avec `package-lock.json`.
2. Sur GitHub, dans **Settings > Pages**, choisir **GitHub Actions** comme **Source**.
3. Le workflow `.github/workflows/deploy.yml` construit et publie le site à chaque push sur `main`. Il peut aussi être lancé à la main depuis l'onglet **Actions**.
