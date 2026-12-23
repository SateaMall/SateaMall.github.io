# Portfolio de Satea Almallouhi : brief pour Claude Code

Ce fichier contient tout le contexte nécessaire pour construire le portfolio de Satea. Lis-le en entier avant de commencer. Parle à Satea en français.

## 1. Règles de travail (non négociables)

- **Aucun déploiement.** Satea gère lui-même le dépôt distant et le déploiement. Ne lance jamais `git push`, ne crée pas de dépôt distant, ne lance aucune commande de déploiement, n'ouvre pas de pull request, ne modifie pas les réglages GitHub. Tu peux faire des commits locaux seulement s'il le demande.
- **GitHub Pages gratuit, sans exception.** Le site doit fonctionner sur l'offre gratuite de GitHub Pages : uniquement des fichiers statiques (HTML, CSS, JS, images, PDF). Pas de rendu serveur, pas de fonctions serverless, pas de service payant, pas de base de données, pas de clé d'API ni de secret dans le code (tout ce qui est dans le dépôt est public). Tout ce qui est dynamique tourne dans le navigateur du visiteur. **Seule exception, décidée par Satea** : l'assistant IA, qui appelle une fonction Azure (section 8). Elle est déployée à part et ne fait pas partie du site construit dans `dist/`.
- **Ne touche jamais au dépôt ni au serveur de LetMeLens.** Le portfolio n'appelle plus son API : il a son propre assistant (section 8).
- **Rien d'inventé.** Le contenu du site vient uniquement de ce fichier. S'il manque une information, mets un `TODO` visible dans le code et demande à Satea. Ne complète jamais avec du vraisemblable (chiffres, dates, technologies, responsabilités).
- **Pas de tiret comme ponctuation** dans les textes visibles, en français comme en anglais : ni tiret cadratin (—), ni tiret demi-cadratin (–), ni tiret simple en incise. Utilise une virgule, deux-points ou un point. Les traits d'union dans les mots composés sont permis (full-stack, auto-hébergé). Les intervalles de dates s'écrivent « 2024 à 2025 » ou « Sep 2024 to Aug 2025 ».
- **Ton factuel et concret.** Pas de formules creuses : « passionné », « motivé », « dynamique », « curieux », « équipe dynamique », « solutions innovantes ». Les phrases décrivent ce qui a été fait, avec les chiffres quand il y en a.
- **Pas de photo de Satea**, pas de numéro de téléphone, pas d'adresse postale. Seulement : Montpellier, e-mail, LinkedIn, GitHub. Satea peut changer d'avis, mais c'est le choix par défaut.
- Demande avant d'installer un outil global ou d'ajouter une dépendance lourde.

## 2. Objectif du site

Une seule page, bilingue (français par défaut, anglais), qui sert de lien unique sur son CV et son profil LinkedIn. Elle doit mener le recruteur vers les preuves : LetMeLens en production, le code sur GitHub, les résultats chiffrés. Postes visés : ingénieur ou développeur logiciel en France, en priorité sur des sujets d'IA, sans exclure le développement classique (Java/Spring, full-stack, Python, data).

## 3. Choix techniques

- **Astro** (dernière version stable), sortie 100 % statique, TypeScript. CSS simple ou Tailwind, au choix, avec très peu de JavaScript côté client. Composants React seulement si c'est vraiment utile.
- **Deux langues** avec le routage i18n d'Astro : `defaultLocale: 'fr'`, `locales: ['fr', 'en']`, `prefixDefaultLocale: false` (français sur `/`, anglais sur `/en/`). Tous les textes dans un seul endroit (`src/i18n/fr.ts` et `src/i18n/en.ts`, ou un fichier de contenu par langue), la même mise en page pour les deux.
- **GitHub Pages** : par défaut, dépôt de site utilisateur `SateaMall.github.io`, donc `site: 'https://sateamall.github.io'` et pas de `base`. Si Satea choisit un autre nom de dépôt, il faudra un `base` : demande-lui avant de coder les liens. Prépare le fichier `.github/workflows/deploy.yml` (action officielle `withastro/action` et `actions/deploy-pages`), mais c'est lui qui décidera de le pousser et d'activer Pages.
- **Qualité** : HTML sémantique, responsive en priorité mobile, contrastes suffisants, navigation au clavier, `prefers-reduced-motion` respecté, mode sombre selon `prefers-color-scheme` (facultatif). Viser 95 ou plus sur Lighthouse.
- **Référencement** : titre et description par langue, balises Open Graph avec une image 1200×630, liens `hreflang` entre les versions FR et EN, `@astrojs/sitemap`, favicon. L'URL canonique doit correspondre au domaine réellement déployé.
- **Erreurs vues sur un autre portfolio, à éviter** :
  - libellés en double à cause des icônes (« GraphRAG GraphRAG ») : icônes décoratives en `aria-hidden="true"`, images décoratives avec `alt=""` ;
  - aucune capture d'écran : ici, chaque projet principal a sa capture ;
  - pas de CV à télécharger : ici, deux boutons CV (FR et EN) bien visibles ;
  - URL canonique et liens de navigation sur des domaines différents.
- Pas d'outil de statistiques ni de cookies (RGPD), sauf demande de Satea.

## 4. Fichiers que Satea fournira

Tant qu'ils manquent, utilise des images neutres de remplacement et liste-les dans le README du dépôt.

- `public/cv/CV_ALMALLOUHI_FR.pdf` et `public/cv/CV_ALMALLOUHI_EN.pdf`
- `public/images/letmelens-portfolio.png`, `public/images/letmelens-assistant.png` (le widget du chatbot), `public/images/observatoire.png`
- `public/og-image.png` (1200×630)

## 5. Structure de la page

1. **Barre de navigation** : Projets, Parcours, Compétences, Contact ; bascule FR/EN ; icônes GitHub et LinkedIn.
2. **En-tête** : nom, titre, résumé, une ligne sur ce qu'il cherche, boutons « Voir LetMeLens », « CV (FR) », « CV (EN) ».
3. **Projets** : quatre cartes principales (capture, texte court, chiffres clés, étiquettes de technologies, liens), puis une liste compacte d'autres projets.
4. **Parcours** : expériences, puis formation.
5. **Compétences** : groupées par catégorie, plus « Ce que je veux approfondir ».
6. **Engagements et centres d'intérêt** : trois lignes.
7. **Contact** et pied de page.

## 6. Contenu

### 6.1 En-tête

FR
- Nom : Mohamad Satea ALMALLOUHI
- Titre : Ingénieur logiciel, Montpellier
- Résumé : Je conçois des applications web full-stack en Java/Spring Boot, React et Python, et je me tourne vers l'IA : applications LLM, RAG et les chaînes de données qui les alimentent.
- Recherche : Ouvert aux postes d'ingénieur logiciel partout en France, en priorité dans l'IA.
- Disponibilité (petite liste sous le résumé, bien visible) : Permis B ; Mobile partout en France, déplacements possibles.

EN
- Title: Software engineer, Montpellier, France
- Summary: I build full-stack web applications with Java/Spring Boot, React and Python, and I'm moving towards AI engineering: LLM applications, RAG and the data pipelines behind them.
- Looking for: Open to software engineering roles anywhere in France, AI-related ones first.
- Availability (short list under the summary): Driving licence (category B); Open to relocation and business travel anywhere in France.

### 6.2 Projets principaux

**1. LetMeLens** (depuis décembre 2025)

FR : Plateforme SaaS de portfolios photo, en production, que j'ai conçue, développée et que j'exploite seul. Comptes et profils, albums, portfolios personnalisables, statistiques. Authentification OAuth2 / OpenID Connect avec Spring Security en plus de la connexion par e-mail, chaîne de traitement d'images (import, compression, métadonnées, plusieurs versions de chaque photo pour un affichage rapide), base de données et index conçus par mes soins, déploiement Docker Compose derrière Nginx, intégration continue avec Jenkins.

EN: A photo portfolio SaaS in production that I designed, built and run on my own. Accounts and profiles, albums, customizable portfolios, statistics. OAuth2 / OpenID Connect login with Spring Security alongside email sign-in, an image processing pipeline (upload, compression, metadata, several versions of each photo for fast display), a database and indexes I designed, deployment with Docker Compose behind Nginx, CI/CD with Jenkins.

Stack : Java, Spring Boot, Spring Security, Hibernate, React, TypeScript, PostgreSQL, Docker, Nginx, Jenkins
Liens : site https://www.letmelens.com/satea-almallouhi ; code https://github.com/SateaMall/Photographic-Portfolio-Manager

**2. Assistant IA de LetMeLens : chatbot RAG auto-hébergé** (novembre 2026)

FR : Un chatbot RAG qui répond aux questions des visiteurs sur LetMeLens et sur son créateur. J'ai rédigé la base de connaissances en Markdown et développé un service Python FastAPI avec LangChain : embeddings Qwen3-Embedding stockés dans PostgreSQL/pgvector, réponses générées par un modèle Qwen 2B via Ollama, sur un serveur sans GPU et sans fournisseur d'IA externe. Un job d'indexation séparé ne recalcule que les documents modifiés, et l'API lit les vecteurs avec un compte en lecture seule. Les réponses s'affichent en streaming dans un widget React/TypeScript.

EN: A RAG chatbot that answers visitors' questions about LetMeLens and its creator. I wrote the Markdown knowledge base and built a Python FastAPI service with LangChain: Qwen3-Embedding embeddings stored in PostgreSQL/pgvector, answers generated by a Qwen 2B model run by Ollama on a CPU-only server, with no external AI provider. A separate indexing job re-embeds only changed documents, and the API reads the vectors through a read-only database account. Answers stream word by word to a React/TypeScript widget.

Chiffres clés (FR / EN) :
- 179 questions d'évaluation : 99 % de réussite à k=6, 85 % à k=1 / 179-question evaluation set: 99% hit rate at k=6, 85% at k=1
- évaluation relancée par Jenkins avant chaque mise en production, bloquée sous 90 % / evaluation re-run by Jenkins before each release, blocked below 90%
- recherche vectorielle en 0,2 s environ / vector search in about 0.2 s
- 4 services Docker Compose derrière Nginx, avec limitation de débit / 4 Docker Compose services behind Nginx with rate limiting
- aucune question stockée (RGPD) / no questions stored (GDPR)

Stack : Python, FastAPI, LangChain, Ollama, Qwen, pgvector, PostgreSQL, React, TypeScript, Docker, Nginx
Liens : « Essayer ici (version Azure) » / "Try it here (Azure version)" (ouvre l'assistant du portfolio, qui est un autre chatbot, section 8) ; essayer sur LetMeLens ; code dans le dépôt Photographic-Portfolio-Manager

**3. Observatoire statistique des fake news** (LIRMM, CNRS, 2024)

FR : Un outil web d'analyse statistique des fake news, conçu au LIRMM (CNRS) pour valoriser les données de recherche d'une doctorante, puis déployé par l'institut allemand GESIS. J'ai extrait 74 000 vérifications de faits du graphe de connaissances ClaimsKG en SPARQL (client paginé, cache Redis), filtré les données incomplètes issues du web scraping selon l'usage de chaque graphique, et développé les API REST en Flask qui alimentent les graphiques interactifs, l'export CSV et une recherche avancée.

EN: A web tool for the statistical analysis of fake news, built at LIRMM (CNRS) to make a PhD student's research data usable, then deployed by the German GESIS institute. I extracted 74,000 fact-checks from the ClaimsKG knowledge graph with SPARQL (paginated client, Redis cache), filtered incomplete scraped data depending on each chart's purpose, and built the Flask REST APIs behind the interactive charts, the CSV export and an advanced search.

Chiffres clés : 74 000 vérifications de faits, 15 sources, collaboration franco-allemande / 74,000 fact-checks, 15 sources, French-German collaboration
Stack : Python, Flask, SPARQL, Redis, Pandas, Angular
Liens : outil en ligne https://data.gesis.org/claimskg/statistical_observatory/ ; code https://github.com/SateaMall/ClaimsKG-Statistical-Repository

**4. Détection de fake news par machine learning** (Master 1, 2024, projet à trois)

FR : Un banc d'essai pour classer des articles de presse (jeu de données CLEF 2022 CheckThat!) en vrai, faux, mixte ou autre. Pipelines scikit-learn comparant 7 classifieurs, le sac de mots et TF-IDF en n-grammes, avec et sans réduction de dimension (SVD), et les 31 combinaisons de prétraitement NLTK, sur 3 tâches de classification. Résultat principal : le choix du modèle pèse bien plus que le prétraitement (environ 15 points contre 2).

EN: A benchmark for classifying news articles (CLEF 2022 CheckThat! dataset) as true, false, mixed or other. scikit-learn pipelines comparing 7 classifiers, bag of words and TF-IDF with n-grams, with and without dimensionality reduction (SVD), and all 31 NLTK preprocessing combinations, across 3 classification tasks. Main finding: the choice of model matters far more than preprocessing (about 15 points versus 2).

Chiffres clés : 77,9 % d'exactitude en vrai contre faux (SVM sur TF-IDF), contre 63 % pour la classe majoritaire / 77.9% accuracy on true versus false (SVM on TF-IDF), against a 63% majority-class baseline
Stack : Python, scikit-learn, NLTK, Pandas, Google Colab
Liens : notebooks et résultats sur Google Drive https://drive.google.com/drive/folders/17DcHbUSssG3ZmoPG9PckYUmQe_I69vxq?usp=sharing

### 6.3 Autres projets (liste compacte, une ligne chacun)

- **Assistant IA de ce portfolio** (projet personnel, décembre 2026) : chatbot RAG qui répond aux questions sur le parcours de Satea, un agent Microsoft Foundry (GPT-6 Luna, File Search) appelé par une fonction Azure en Python. Réponses en streaming, identité managée à la place d'une clé d'API, limites de débit. / This portfolio's AI assistant: a RAG chatbot that answers questions about Satea's background, a Microsoft Foundry agent (GPT-6 Luna, File Search) called by a Python Azure Function. Streamed answers, a managed identity instead of an API key, rate limiting. https://github.com/SateaMall/SateaMall.github.io/tree/main/portfolio-chat-function
- **Entrepôt de données Apple Store** (Master 1, projet à quatre) : modélisation en étoile de deux data marts (ventes, stocks) et requêtes analytiques en SQL Oracle (ROLLUP, CUBE). / Data warehouse for Apple Stores: star schema with two data marts (sales, stock) and analytical queries in Oracle SQL (ROLLUP, CUBE). https://github.com/SateaMall/Apple-Data-WareHouse
- **Hôtellerie** (Master 1) : architecture distribuée, services de réservation REST en Java Spring, interrogés par une agence de voyage qui compare les prix. / Distributed architecture: hotel booking REST services in Java Spring, queried by a travel agency that compares prices. https://github.com/SateaMall/RestHotelService
- **Hairbrb** (Master 1, en binôme) : site de réservation de logements inspiré d'Airbnb, avec calendrier de disponibilités (Angular, Node.js, MongoDB). / An Airbnb-style booking site with an availability calendar (Angular, Node.js, MongoDB). https://github.com/SateaMall/Hairbrb
- **Inteco** (Master 1, en binôme) : application Android de mise en relation entre candidats et recruteurs (Java, Firebase). / Android app connecting job seekers and recruiters (Java, Firebase). https://github.com/tony-nguyen1/Inteco ; démo https://youtu.be/t7TYONoK8DU
- **Cabinet vétérinaire réparti** (Master 1) : application client-serveur en Java RMI. / Distributed veterinary clinic application in Java RMI. https://github.com/SateaMall/RMIVeterinaire

### 6.4 Parcours

Expériences

- **Ingénieur logiciel full-stack, LetMeLens** (projet indépendant), Montpellier, depuis décembre 2025. Voir les projets 1 et 2. / Full-stack software engineer, LetMeLens (independent project), Montpellier, since Dec 2025.
- **Ingénieur logiciel, Ivalua**, Montpellier, septembre 2024 à août 2025.
  FR : Progiciel SaaS de gestion des achats (Source-to-Pay). Développement, tests et mise en production des évolutions pour deux grands comptes ; investigation d'incidents des logs au code puis à la base de données, avec débogage SQL ; pilotage d'une montée de version majeure pour un grand compte, trois mois du freeze au Go Live, puis hypercare. C#/.NET, Angular, SQL Server.
  EN: SaaS procurement software (Source-to-Pay). Developed, tested and released changes for two major accounts; investigated incidents from logs to code to database, with SQL debugging; led a major version upgrade for a key account, three months from code freeze to go-live, followed by hypercare. C#/.NET, Angular, SQL Server.
- **Développeur full-stack en recherche, LIRMM (CNRS)**, Montpellier, 2024 (6 mois). Voir le projet 3. / Full-stack developer in research, LIRMM (CNRS), Montpellier, 2024 (6 months).

Chaque expérience affiche aussi ses mots-clés en étiquettes, même s'ils figurent déjà dans les projets (demande de Satea) :
- LetMeLens : Java, Spring Boot, Spring Security, Hibernate, OAuth2 / OpenID Connect, React, TypeScript, PostgreSQL, Python, FastAPI, LangChain, Ollama, RAG, pgvector, Docker Compose, Nginx, Jenkins, CI/CD
- Ivalua : C#, .NET, Angular, SQL Server, SaaS, Source-to-Pay, débogage SQL, mise en production, montée de version / SQL debugging, production releases, version upgrade
- LIRMM : Python, Flask, API REST, SPARQL, graphe de connaissances, Redis, Pandas, Angular / REST API, knowledge graph

Formation

- Licence et Master Informatique, parcours Génie logiciel, option Data & IA, Faculté des sciences de Montpellier, 2020 à 2025. / BSc and MSc in Computer Science, Software Engineering, Data & AI track, University of Montpellier, 2020 to 2025.
- Formation Microsoft AI-103, applications et agents IA sur Azure (en cours). / Microsoft AI-103 training, AI apps and agents on Azure (in progress).
- Certification Codebashing : développement sécurisé et gestion des vulnérabilités, 2025. / Codebashing certification: secure development and vulnerability management, 2025.
- Diplôme d'études en langue française, avec bourse de mérite, Université Sorbonne Nouvelle, Paris, 2019 à 2020. / French language diploma with a merit scholarship, Sorbonne Nouvelle University, Paris, 2019 to 2020.

### 6.5 Compétences

- Langages / Languages : Java, Python, TypeScript, JavaScript, SQL, C#
- Back-end : Spring Boot, Spring Security, Hibernate, FastAPI, Flask, .NET
- Front-end : React, Angular
- IA et données / AI and data : LangChain, Ollama, RAG, pgvector, scikit-learn, NLTK, Pandas, SPARQL
- Bases de données / Databases : PostgreSQL, SQL Server, Oracle, Redis, MongoDB, MySQL
- DevOps : Docker, Docker Compose, Nginx, Jenkins, CI/CD, Git, Linux
- Langues / Languages : français C2, anglais C1, arabe langue maternelle / French C2, English C1, Arabic native

Ce que je veux approfondir / What I want to work on :
- Applications LLM et agents IA (LangChain, Azure AI) / LLM applications and AI agents (LangChain, Azure AI)
- RAG, embeddings et recherche vectorielle / RAG, embeddings and vector search
- Back-ends Python, développement full-stack et chaînes de données / Python backends, full-stack development and data pipelines
- Cloud et conteneurs (Docker, Kubernetes) / Cloud and containers (Docker, Kubernetes)

N'affiche pas de niveaux (barres, pourcentages, étoiles).

### 6.6 Engagements et centres d'intérêt

- Le Vieux Biclou, Montpellier (depuis 2025) : réparation et recyclage de vélos, événements. / Volunteer bike mechanic at Le Vieux Biclou, Montpellier (since 2025): repairing and recycling bikes, events.
- WWOOF (2022 et 2026) : maraîchage et transformation de légumes en ferme biologique. / WWOOF volunteer on an organic farm (2022 and 2026).
- Photographie : 1er prix régional du concours photo du CROUS, expositions à la Mairie de Montpellier et à la Maison des relations internationales. / Photography: first regional prize in the CROUS photo contest, exhibited at Montpellier City Hall and the Maison des relations internationales.

### 6.7 Contact

- E-mail : sate3.mallouhi@gmail.com
- LinkedIn : https://linkedin.com/in/satea-almallouhi
- GitHub : https://github.com/SateaMall
- Basé à Montpellier, mobile partout en France, déplacements possibles, permis B. / Based in Montpellier, open to relocation and business travel anywhere in France, driving licence (B).

## 7. Ce qu'il ne faut jamais écrire

- LetMeLens n'est ni un « hobby » ni une entreprise ou une activité commerciale : c'est un projet SaaS personnel en production.
- Ivalua : jamais « support », jamais « Technical Account Manager », jamais « paramétrage ».
- LIRMM : ne pas parler de migration de Django vers Flask.
- Assistant RAG : pas de MCP, pas de « premiers mots en moins d'une seconde », pas de « 50 questions » ni de « 100 % en top 2 ».
- Machine learning : pas de deep learning ni de réseaux de neurones, pas de validation croisée, de GridSearch, de F-mesure ni de rééquilibrage des classes, pas le chiffre de 92 %, et ne pas laisser croire qu'il l'a fait seul.
- Entrepôt de données : pas d'ETL, pas d'outil de BI, pas de big data (Hadoop, Spark).
- Hairbrb : ne pas écrire qu'il a codé seul le serveur Node.js.
- Pas d'architecture logicielle présentée comme une passion.

## 8. L'assistant IA sur le portfolio (en place depuis le 23/12/2026)

Le portfolio a son propre assistant, pour qu'un recruteur pose ses questions sur le parcours de Satea. **Il y a deux chatbots, ne les confonds jamais** :

| | Portfolio | LetMeLens (projet 2) |
| --- | --- | --- |
| Modèle | GPT-6 Luna sur Azure | Qwen 2B via Ollama, auto-hébergé |
| Technique | agent Microsoft Foundry avec File Search (RAG) | FastAPI, LangChain, pgvector |
| Où en parler sur le site | en-tête et panneau de l'assistant | carte du projet 2 |

« Auto-hébergé » et « sans fournisseur d'IA externe » ne sont vrais que pour LetMeLens. Ne les écris jamais à propos de l'assistant du portfolio.

**Le trajet d'une question**

    Portfolio (GitHub Pages) → fonction Azure `portfolio-chat-satea` → agent Foundry

- La fonction (Python, plan Flex Consumption, France Central) est dans `portfolio-chat-function/`, avec son propre README et ses tests. Elle se déploie depuis VS Code, pas avec GitHub Pages. Elle est nécessaire parce que l'agent refuse les appels anonymes.
- Aucune clé : la fonction utilise son identité managée. N'ajoute jamais de clé ni de secret Azure dans ce dépôt, qui est public.
- Satea gère lui-même Azure, l'agent, ses consignes, ses documents et le déploiement de la fonction. Ne modifie rien dans Azure sans son accord.

**L'API** (adresse dans `src/config.ts`, constante `CHAT_API_URL`)
- `GET` : réveille la fonction, qui s'éteint sans visite. Le widget l'appelle une fois, à la première ouverture du panneau.
- `POST`, corps JSON `{"question": "..."}`, 500 caractères au maximum. Chaque question est indépendante : l'historique n'est pas envoyé.
- Réponse en streaming, une ligne JSON par événement (`application/x-ndjson`) :
  - `{"type": "token", "text": "..."}` : un morceau de réponse, à ajouter au texte affiché ;
  - `{"type": "done"}` : fin normale ;
  - `{"type": "error", "message": ""}` : erreur pendant la réponse. Si le message est vide, le widget affiche son propre texte, dans la langue de la page.
- Erreurs HTTP avant le streaming : 422 (question absente ou trop longue), 429 (trop de questions), 503 (assistant indisponible).
- La fonction autorise les origines `https://sateamall.github.io` et `http://localhost:4321` (CORS). Pour tester en local, le site doit donc tourner sur le port 4321. Les tests posent de vraies questions, facturées et limitées à quelques-unes par minute : simule les pannes au lieu d'appeler l'API.

**Le widget** (`src/components/ChatWidget.astro` et `src/scripts/chat.ts`), comportement à conserver
- Bouton flottant en bas à droite, « Une question sur mon parcours ? » / « Ask about my background », et bouton « Essayer ici (version Azure) » sur la carte du projet 2.
- Pas de React. Le script est chargé seulement à la première ouverture du panneau.
- Affichage au fil de l'eau, bouton **Stop**, requête annulée à la fermeture du panneau, compteur et limite de 500 caractères.
- Accessibilité : panneau en `role="dialog"` avec un titre, focus dans le champ à l'ouverture et rendu au bouton à la fermeture, fermeture avec Échap, réponses annoncées avec `aria-live="polite"`, clavier et téléphone (plein écran sur mobile).
- Trois exemples de questions cliquables. Textes en français et en anglais dans `src/i18n`. Les réponses du modèle ne sont pas traduites.
- Confidentialité, sous le champ : « Ce site n'enregistre pas vos questions. Elles sont traitées par Microsoft Azure, dans l'UE, pour générer les réponses. » / "This site does not store your questions. They are processed by Microsoft Azure, in the EU, to generate the answers." À revoir si le modèle, sa région ou la fonction changent.
- En cas de panne : « L'assistant est indisponible pour le moment. », sans casser la page.
- `CHAT_ENABLED` dans `src/config.ts` permet de couper l'assistant en une ligne.

**Plus tard, seulement avec l'accord de Satea**
- Une page de détail par projet principal, si la page unique devient trop longue.

## 9. README du dépôt

Écris un README court pour Satea : lancer le site en local (`npm install`, `npm run dev`), construire (`npm run build`, `npm run preview`), où modifier les textes FR et EN, la liste des images et PDF à ajouter, comment activer ou couper l'assistant IA, et les étapes de déploiement sur GitHub Pages qu'il fera lui-même (pousser le dépôt, puis dans Settings > Pages choisir « GitHub Actions » comme source).

## 10. Modifications demandées le 02/12/2026 (faites)

Ces points sont en place. Pour l'assistant, la section 8 fait foi : il est passé sur Azure le 23/12/2026.

Satea aime le site actuel : ne change ni la mise en page ni le style, ajoute seulement ceci.

1. **Permis et mobilité** : sous le résumé de l'en-tête, une petite liste « Permis B » et « Mobile partout en France, déplacements possibles » (EN : "Driving licence (category B)", "Open to relocation and business travel anywhere in France"), et la même information dans la section Contact (section 6.7).
2. **L'assistant IA** : le widget décrit en section 8, avec son bouton sur la carte du projet 2.
3. **GitHub Pages gratuit** : vérifie que `npm run build` produit toujours un site 100 % statique dans `dist/`, sans secret, et que le workflow `.github/workflows/deploy.yml` reste compatible avec l'offre gratuite.
4. Mets à jour le README (section 9).
5. Vérifie le rendu avec Playwright, en français et en anglais, sur ordinateur et sur téléphone, y compris le panneau du chatbot ouvert et son message d'erreur quand l'API ne répond pas.
