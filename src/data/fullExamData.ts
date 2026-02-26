import { Question } from './certificationData';

export const FULL_EXAM_DATA: Question[] = [
  // --- STRATÉGIE & ROI (1-14) ---
  {
    id: 'strat-1',
    category: 'Strategy',
    chapter: 'Vision Stratégique',
    question: "Dans une stratégie 'AI-First', quel est le principal risque d'un déploiement massif sans phase de 'Discovery' préalable ?",
    options: [
      "L'augmentation des coûts de serveurs",
      "Le désalignement entre les capacités techniques et les besoins métiers réels",
      "La perte de vitesse face à la concurrence",
      "Le mécontentement des actionnaires"
    ],
    correctIndex: 1,
    justification: "Sans phase de découverte, on risque de construire des solutions techniquement brillantes mais qui ne résolvent aucun problème métier prioritaire.",
    points: 10,
    isCritical: false
  },
  {
    id: 'strat-2',
    category: 'Strategy',
    chapter: 'ROI & Valeur',
    question: "Comment calculer le ROI d'un projet d'IA Générative axé sur la productivité interne ?",
    options: [
      "Uniquement par la réduction de la masse salariale",
      "Par le gain de temps multiplié par le coût horaire, pondéré par la qualité de l'output",
      "Par le nombre de tokens consommés par mois",
      "Par le nombre de licences logicielles économisées"
    ],
    correctIndex: 1,
    justification: "Le ROI doit inclure le temps libéré mais aussi la qualité et la valeur ajoutée des tâches désormais réalisables.",
    points: 10,
    isCritical: false
  },
  {
    id: 'strat-3',
    category: 'Strategy',
    chapter: 'Build vs Buy',
    question: "Quel est l'argument majeur en faveur du 'Build' (développement interne) pour une solution d'IA critique ?",
    options: [
      "Le coût initial plus faible",
      "La rapidité de mise sur le marché",
      "Le contrôle total sur la propriété intellectuelle et la souveraineté des données",
      "La maintenance déléguée au fournisseur"
    ],
    correctIndex: 2,
    justification: "Le développement interne permet de garder la main sur les actifs stratégiques et d'éviter la dépendance (lock-in).",
    points: 10,
    isCritical: false
  },
  {
    id: 'strat-4',
    category: 'Strategy',
    chapter: 'Tokenomics',
    question: "Dans le modèle de tarification par token, quel facteur influence le plus la dérive budgétaire d'un chatbot RAG ?",
    options: [
      "Le nombre d'utilisateurs uniques",
      "La taille de la fenêtre de contexte et le nombre de documents récupérés par requête",
      "Le choix de la police d'écriture dans l'interface",
      "La vitesse de connexion internet"
    ],
    correctIndex: 1,
    justification: "Plus on injecte de contexte (documents) dans le prompt, plus la consommation de tokens par requête augmente drastiquement.",
    points: 10,
    isCritical: false
  },
  {
    id: 'strat-5',
    category: 'Strategy',
    chapter: 'Opportunités',
    question: "Quelle est la différence entre 'Automatisation' et 'Augmentation' dans une stratégie IA ?",
    options: [
      "Il n'y a aucune différence",
      "L'automatisation remplace l'humain, l'augmentation lui donne des super-pouvoirs pour faire mieux/plus",
      "L'augmentation est plus coûteuse que l'automatisation",
      "L'automatisation ne concerne que les tâches physiques"
    ],
    correctIndex: 1,
    justification: "L'augmentation vise à améliorer la performance humaine plutôt qu'à supprimer le poste.",
    points: 10,
    isCritical: false
  },
  {
    id: 'strat-6',
    category: 'Strategy',
    chapter: 'Gouvernance Stratégique',
    question: "Pourquoi un 'AI Steering Committee' est-il indispensable dans une grande organisation ?",
    options: [
      "Pour valider les notes de frais des ingénieurs",
      "Pour arbitrer les priorités entre métiers, tech, juridique et éthique",
      "Pour choisir les couleurs du logo de l'IA",
      "Pour remplacer le DSI"
    ],
    correctIndex: 1,
    justification: "L'IA touche à trop de domaines pour être gérée par un seul département ; un arbitrage transverse est nécessaire.",
    points: 10,
    isCritical: false
  },
  {
    id: 'strat-7',
    category: 'Strategy',
    chapter: 'Vendor Lock-in',
    question: "Comment mitiger le risque de dépendance vis-à-vis d'un fournisseur de LLM (ex: OpenAI, Anthropic) ?",
    options: [
      "En signant un contrat de 10 ans",
      "En utilisant des frameworks d'abstraction (type LangChain) et des modèles Open Source en parallèle",
      "En ne mettant jamais à jour son code",
      "En utilisant uniquement les API gratuites"
    ],
    correctIndex: 1,
    justification: "L'abstraction permet de changer de modèle sous-jacent avec un minimum de refactorisation.",
    points: 10,
    isCritical: false
  },
  {
    id: 'strat-8',
    category: 'Strategy',
    chapter: 'Maturité IA',
    question: "Quelle est la première étape du modèle de maturité IA pour une entreprise ?",
    options: [
      "Le déploiement d'un LLM propriétaire",
      "L'expérimentation isolée et l'acculturation des équipes",
      "Le remplacement du service client par une IA",
      "L'achat de 1000 cartes GPU"
    ],
    correctIndex: 1,
    justification: "La maturité commence par la compréhension et les tests à petite échelle avant l'industrialisation.",
    points: 10,
    isCritical: false
  },
  {
    id: 'strat-9',
    category: 'Strategy',
    chapter: 'Écosystème',
    question: "Quel rôle joue l'Open Source dans une stratégie IA d'entreprise ?",
    options: [
      "Aucun, c'est trop risqué",
      "Il permet de réduire les coûts et d'assurer une souveraineté sur les modèles critiques",
      "Il sert uniquement à faire de la veille",
      "Il est obligatoire selon l'AI Act"
    ],
    correctIndex: 1,
    justification: "Les modèles Open Source (Llama, Mistral) offrent une alternative souveraine aux modèles propriétaires.",
    points: 10,
    isCritical: false
  },
  {
    id: 'strat-10',
    category: 'Strategy',
    chapter: 'Time to Market',
    question: "Quel est l'avantage principal d'une approche 'MVP' (Minimum Viable Product) pour un projet IA ?",
    options: [
      "Dépenser tout le budget d'un coup",
      "Valider l'appétence métier et la faisabilité technique avant de scaler",
      "Éviter de parler aux utilisateurs finaux",
      "Garantir 100% de précision dès le premier jour"
    ],
    correctIndex: 1,
    justification: "L'IA étant incertaine par nature, tester vite permet d'échouer vite ou de pivoter sans gaspiller de ressources.",
    points: 10,
    isCritical: false
  },
  {
    id: 'strat-11',
    category: 'Strategy',
    chapter: 'Scalabilité',
    question: "Quel est le plus grand défi lors du passage du POC (Proof of Concept) à l'échelle industrielle ?",
    options: [
      "Le choix du langage de programmation",
      "La gestion de la charge, des coûts de tokens et de la dérive des modèles (drift)",
      "Le design de l'icône de l'application",
      "Le nom du projet"
    ],
    correctIndex: 1,
    justification: "Maintenir la performance et les coûts sur des millions de requêtes est bien plus complexe qu'un test sur 10 documents.",
    points: 10,
    isCritical: false
  },
  {
    id: 'strat-12',
    category: 'Strategy',
    chapter: 'Talents',
    question: "Quelle compétence est devenue critique pour les métiers non-techniques avec l'IA Gen ?",
    options: [
      "Le développement en C++",
      "Le Prompt Engineering et la pensée critique face aux outputs",
      "La réparation de serveurs",
      "La dactylographie rapide"
    ],
    correctIndex: 1,
    justification: "Savoir piloter l'IA et vérifier ses réponses est la compétence clé de l'ère générative.",
    points: 10,
    isCritical: false
  },
  {
    id: 'strat-13',
    category: 'Strategy',
    chapter: 'Souveraineté',
    question: "Pourquoi la localisation géographique des serveurs d'inférence est-elle un enjeu stratégique ?",
    options: [
      "Pour la rapidité de l'électricité",
      "Pour la conformité RGPD et la protection contre les lois extra-territoriales (Cloud Act)",
      "Pour le climat dans la salle serveur",
      "Pour le fuseau horaire des ingénieurs"
    ],
    correctIndex: 1,
    justification: "Les données sensibles ne doivent pas sortir de juridictions protectrices.",
    points: 10,
    isCritical: true
  },
  {
    id: 'strat-14',
    category: 'Strategy',
    chapter: 'Futur du travail',
    question: "Quelle est la vision la plus réaliste de l'impact de l'IA sur l'emploi à 5 ans ?",
    options: [
      "Disparition totale du travail humain",
      "Transformation profonde des tâches : l'humain se concentre sur la validation, l'empathie et la stratégie",
      "Aucun changement, l'IA est une mode passagère",
      "Retour au travail manuel uniquement"
    ],
    correctIndex: 1,
    justification: "L'IA déplace la valeur ajoutée humaine vers le haut de la chaîne de décision.",
    points: 10,
    isCritical: false
  },

  // --- ARCHITECTURE & TECH (15-28) ---
  {
    id: 'tech-1',
    category: 'Tech',
    chapter: 'Fondamentaux LLM',
    question: "Quel est le rôle du mécanisme d'Attention dans l'architecture Transformer ?",
    options: [
      "Vérifier si l'utilisateur est attentif",
      "Permettre au modèle de pondérer l'importance de chaque mot par rapport aux autres dans une phrase",
      "Réduire la consommation électrique du GPU",
      "Accélérer la vitesse de frappe du texte"
    ],
    correctIndex: 1,
    justification: "L'attention permet de comprendre le contexte global d'une séquence plutôt que de traiter les mots de façon isolée.",
    points: 10,
    isCritical: false
  },
  {
    id: 'tech-2',
    category: 'Tech',
    chapter: 'Fine-tuning',
    question: "Qu'est-ce que le LoRA (Low-Rank Adaptation) ?",
    options: [
      "Une marque de processeur",
      "Une technique de fine-tuning efficace qui n'entraîne qu'une petite fraction des paramètres",
      "Un protocole de communication sans fil",
      "Une méthode de compression d'images"
    ],
    correctIndex: 1,
    justification: "LoRA permet d'adapter un modèle géant avec très peu de ressources de calcul.",
    points: 10,
    isCritical: false
  },
  {
    id: 'tech-3',
    category: 'Tech',
    chapter: 'Quantization',
    question: "Pourquoi utilise-t-on la quantification (ex: passage de FP16 à INT8) sur les modèles ?",
    options: [
      "Pour améliorer la précision mathématique",
      "Pour réduire la taille mémoire du modèle et accélérer l'inférence sur du matériel grand public",
      "Pour changer la langue du modèle",
      "Pour supprimer les biais de genre"
    ],
    correctIndex: 1,
    justification: "La quantification sacrifie un peu de précision pour un gain immense en efficacité et en coût.",
    points: 10,
    isCritical: false
  },
  {
    id: 'tech-4',
    category: 'Tech',
    chapter: 'Inférence',
    question: "Qu'est-ce que la latence 'Time To First Token' (TTFT) ?",
    options: [
      "Le temps total pour générer une page",
      "Le délai entre la requête et l'apparition du premier caractère de la réponse",
      "Le temps d'allumage du serveur",
      "La durée de vie d'un token"
    ],
    correctIndex: 1,
    justification: "Le TTFT est crucial pour l'expérience utilisateur (perception de réactivité).",
    points: 10,
    isCritical: false
  },
  {
    id: 'tech-5',
    category: 'Tech',
    chapter: 'Context Window',
    question: "Quel est le risque majeur d'une fenêtre de contexte trop large (ex: 1 million de tokens) ?",
    options: [
      "Le modèle oublie son nom",
      "La perte d'attention au milieu du contexte ('Lost in the Middle') et l'explosion des coûts",
      "Le texte devient illisible",
      "Le modèle s'arrête de répondre"
    ],
    correctIndex: 1,
    justification: "Plus le contexte est long, plus le modèle a du mal à retrouver une information précise située au milieu.",
    points: 10,
    isCritical: false
  },
  {
    id: 'tech-6',
    category: 'Tech',
    chapter: 'Multi-modalité',
    question: "Qu'est-ce qu'un modèle multi-modal ?",
    options: [
      "Un modèle qui parle plusieurs langues",
      "Un modèle capable de traiter et générer différents types de données (texte, image, audio, vidéo)",
      "Un modèle qui a plusieurs créateurs",
      "Un modèle qui fonctionne sur plusieurs serveurs"
    ],
    correctIndex: 1,
    justification: "La multi-modalité permet une interaction plus riche et naturelle (ex: GPT-4o).",
    points: 10,
    isCritical: false
  },
  {
    id: 'tech-7',
    category: 'Tech',
    chapter: 'Architecture RAG',
    question: "Dans un système RAG, quel composant transforme le texte en vecteurs numériques ?",
    options: [
      "Le tokenizer",
      "Le modèle d'Embedding",
      "La base de données SQL",
      "Le processeur graphique"
    ],
    correctIndex: 1,
    justification: "L'embedding capture la sémantique du texte sous forme de coordonnées mathématiques.",
    points: 10,
    isCritical: false
  },
  {
    id: 'tech-8',
    category: 'Tech',
    chapter: 'Agents IA',
    question: "Quelle est la caractéristique principale d'un 'Agent' par rapport à un simple Chatbot ?",
    options: [
      "Il est plus poli",
      "Il a la capacité d'utiliser des outils externes et de planifier des actions pour atteindre un but",
      "Il coûte moins cher",
      "Il ne fait jamais d'erreurs"
    ],
    correctIndex: 1,
    justification: "L'agent est autonome dans l'exécution de tâches complexes (ex: réserver un vol).",
    points: 10,
    isCritical: false
  },
  {
    id: 'tech-9',
    category: 'Tech',
    chapter: 'Température',
    question: "Que contrôle le paramètre 'Temperature' lors de la génération ?",
    options: [
      "La chaleur du processeur",
      "Le degré de créativité et d'aléa dans le choix des mots",
      "La vitesse de génération",
      "Le nombre de mots autorisés"
    ],
    correctIndex: 1,
    justification: "Une température basse (0) rend le modèle déterministe, une température haute (1+) le rend créatif/imprévisible.",
    points: 10,
    isCritical: false
  },
  {
    id: 'tech-10',
    category: 'Tech',
    chapter: 'Hallucinations',
    question: "Quelle est la cause technique principale d'une hallucination ?",
    options: [
      "Un virus informatique",
      "Le modèle prédit le token suivant le plus probable statistiquement, même s'il est factuellement faux",
      "Le serveur est en surchauffe",
      "L'utilisateur a posé une question trop difficile"
    ],
    correctIndex: 1,
    justification: "Les LLM sont des moteurs statistiques, pas des bases de connaissances factuelles.",
    points: 10,
    isCritical: false
  },
  {
    id: 'tech-11',
    category: 'Tech',
    chapter: 'GPU vs CPU',
    question: "Pourquoi les GPU sont-ils préférés pour l'IA ?",
    options: [
      "Ils sont plus jolis",
      "Leur architecture massivement parallèle est idéale pour les calculs matriciels de l'IA",
      "Ils consomment moins d'énergie",
      "Ils sont plus faciles à programmer"
    ],
    correctIndex: 1,
    justification: "L'IA repose sur des milliards de multiplications de matrices, ce que les GPU font par excellence.",
    points: 10,
    isCritical: false
  },
  {
    id: 'tech-12',
    category: 'Tech',
    chapter: 'Open Source Tech',
    question: "Qu'est-ce que 'Hugging Face' dans l'écosystème IA ?",
    options: [
      "Un filtre Instagram",
      "La plateforme de référence pour le partage de modèles, datasets et démos Open Source",
      "Un nouveau type de réseau de neurones",
      "Une entreprise de robotique"
    ],
    correctIndex: 1,
    justification: "C'est le 'GitHub' de l'Intelligence Artificielle.",
    points: 10,
    isCritical: false
  },
  {
    id: 'tech-13',
    category: 'Tech',
    chapter: 'Prompt Engineering',
    question: "Qu'est-ce que le 'Few-Shot Prompting' ?",
    options: [
      "Donner très peu d'instructions",
      "Fournir quelques exemples de couples (entrée, sortie) dans le prompt pour guider le modèle",
      "Poser la question plusieurs fois",
      "Utiliser des mots courts"
    ],
    correctIndex: 1,
    justification: "Les exemples aident le modèle à comprendre le format et le style attendus sans fine-tuning.",
    points: 10,
    isCritical: false
  },
  {
    id: 'tech-14',
    category: 'Tech',
    chapter: 'Chain of Thought',
    question: "Pourquoi demander au modèle de 'réfléchir étape par étape' améliore-t-il les résultats ?",
    options: [
      "Cela lui donne plus de temps pour chauffer",
      "Cela force le modèle à décomposer un raisonnement complexe, réduisant les erreurs logiques",
      "C'est une formule magique sans fondement technique",
      "Cela réduit le nombre de tokens utilisés"
    ],
    correctIndex: 1,
    justification: "Le 'Chain of Thought' permet d'utiliser plus de tokens de calcul interne pour la logique.",
    points: 10,
    isCritical: false
  },

  // --- DATA & RAG (29-42) ---
  {
    id: 'data-1',
    category: 'Data',
    chapter: 'Vector Databases',
    question: "Quelle est la fonction principale d'une base de données vectorielle (ex: Pinecone, Milvus) ?",
    options: [
      "Stocker des images haute définition",
      "Effectuer des recherches de similarité sémantique à grande échelle",
      "Remplacer Excel",
      "Calculer des trajectoires de missiles"
    ],
    correctIndex: 1,
    justification: "Elle permet de trouver les documents les plus proches d'une requête en comparant leurs vecteurs d'embedding.",
    points: 10,
    isCritical: false
  },
  {
    id: 'data-2',
    category: 'Data',
    chapter: 'Chunking',
    question: "Pourquoi le 'Chunking' (découpage) des documents est-il critique en RAG ?",
    options: [
      "Pour que le texte soit plus joli",
      "Pour respecter la fenêtre de contexte du LLM et assurer que les segments récupérés sont pertinents",
      "Pour économiser de l'espace disque",
      "Pour accélérer la lecture humaine"
    ],
    correctIndex: 1,
    justification: "Un chunk trop gros dilue l'information, un chunk trop petit perd le contexte.",
    points: 10,
    isCritical: false
  },
  {
    id: 'data-3',
    category: 'Data',
    chapter: 'Embeddings',
    question: "Que se passe-t-il si vous utilisez un modèle d'embedding différent pour l'indexation et pour la requête ?",
    options: [
      "Rien, c'est compatible",
      "Le système ne trouvera aucun résultat pertinent car les espaces vectoriels sont différents",
      "La réponse sera simplement plus lente",
      "Le texte sera traduit automatiquement"
    ],
    correctIndex: 1,
    justification: "L'harmonie du modèle d'embedding est obligatoire pour que les coordonnées correspondent.",
    points: 10,
    isCritical: true
  },
  {
    id: 'data-4',
    category: 'Data',
    chapter: 'Data Quality',
    question: "Quel est l'impact de données 'bruyantes' (OCR raté, doublons) dans une base de connaissances IA ?",
    options: [
      "L'IA va corriger les erreurs toute seule",
      "Dégradation directe de la qualité des réponses et risque d'hallucinations sourcées",
      "Aucun impact sur un LLM moderne",
      "Le modèle va simplement ignorer ces données"
    ],
    correctIndex: 1,
    justification: "Garbage In, Garbage Out : la qualité de l'IA dépend de la propreté de sa source de données.",
    points: 10,
    isCritical: false
  },
  {
    id: 'data-5',
    category: 'Data',
    chapter: 'Privacy',
    question: "Comment protéger les données personnelles (PII) avant d'envoyer un document à un LLM tiers ?",
    options: [
      "En demandant gentiment au LLM de ne pas les lire",
      "En utilisant des techniques d'anonymisation ou de pseudonymisation automatisées",
      "En mettant le texte en gras",
      "En changeant l'extension du fichier"
    ],
    correctIndex: 1,
    justification: "La protection des données doit se faire en amont de l'envoi à l'API.",
    points: 10,
    isCritical: true
  },
  {
    id: 'data-6',
    category: 'Data',
    chapter: 'Metadata',
    question: "À quoi servent les métadonnées dans une base vectorielle ?",
    options: [
      "À rien, c'est du surplus",
      "À filtrer les résultats (ex: par date, par département) avant ou après la recherche vectorielle",
      "À stocker le mot de passe de la base",
      "À colorer l'interface"
    ],
    correctIndex: 1,
    justification: "Le filtrage hybride (vecteur + métadonnées) est la clé d'un RAG performant.",
    points: 10,
    isCritical: false
  },
  {
    id: 'data-7',
    category: 'Data',
    chapter: 'Synthetic Data',
    question: "Qu'est-ce que la donnée synthétique ?",
    options: [
      "De la donnée fausse créée pour tromper l'IA",
      "De la donnée générée par un modèle pour entraîner un autre modèle ou tester un système",
      "De la donnée provenant de capteurs physiques",
      "De la donnée cryptée"
    ],
    correctIndex: 1,
    justification: "Elle permet de pallier le manque de données réelles ou de protéger la confidentialité.",
    points: 10,
    isCritical: false
  },
  {
    id: 'data-8',
    category: 'Data',
    chapter: 'ETL for AI',
    question: "En quoi l'ETL pour l'IA diffère-t-il de l'ETL classique ?",
    options: [
      "Il est plus rapide",
      "Il inclut des étapes de découpage sémantique et de génération d'embeddings",
      "Il n'utilise pas de base de données",
      "Il est géré par des robots"
    ],
    correctIndex: 1,
    justification: "Le pipeline doit préparer la donnée pour une consommation non-structurée par le LLM.",
    points: 10,
    isCritical: false
  },
  {
    id: 'data-9',
    category: 'Data',
    chapter: 'Retrieval Strategy',
    question: "Qu'est-ce que le 'Re-ranking' dans un pipeline RAG ?",
    options: [
      "Changer le nom des documents",
      "Une étape qui ré-évalue la pertinence des N meilleurs résultats pour ne garder que les plus précis",
      "Supprimer les documents les plus anciens",
      "Voter pour son document préféré"
    ],
    correctIndex: 1,
    justification: "Le re-ranking améliore drastiquement la précision en utilisant un modèle plus lent mais plus fin sur une petite sélection.",
    points: 10,
    isCritical: false
  },
  {
    id: 'data-10',
    category: 'Data',
    chapter: 'Data Governance',
    question: "Qui doit être responsable de la qualité des données sources pour l'IA ?",
    options: [
      "Le stagiaire",
      "Les Data Owners métiers, accompagnés par la direction Data/IA",
      "Le fournisseur du LLM",
      "Personne, l'IA s'adapte"
    ],
    correctIndex: 1,
    justification: "La responsabilité de la donnée doit rester proche du métier qui la produit.",
    points: 10,
    isCritical: false
  },
  {
    id: 'data-11',
    category: 'Data',
    chapter: 'Knowledge Graph',
    question: "Quel est l'avantage de combiner un Graphe de Connaissances avec un RAG ?",
    options: [
      "C'est plus joli visuellement",
      "Cela permet de capturer des relations complexes et explicites entre les entités, réduisant les erreurs logiques",
      "Cela remplace le besoin de LLM",
      "Cela réduit la taille des fichiers"
    ],
    correctIndex: 1,
    justification: "Le Graph-RAG apporte une structure logique que le vecteur seul peine parfois à saisir.",
    points: 10,
    isCritical: false
  },
  {
    id: 'data-12',
    category: 'Data',
    chapter: 'Data Leakage',
    question: "Comment éviter que des données confidentielles d'un département ne fuitent vers un autre via un chatbot RAG ?",
    options: [
      "En faisant confiance aux utilisateurs",
      "En implémentant un contrôle d'accès (ACL) strict au niveau de la base vectorielle",
      "En cryptant les réponses",
      "En débranchant le serveur la nuit"
    ],
    correctIndex: 1,
    justification: "L'IA ne doit avoir accès qu'aux documents que l'utilisateur a le droit de voir.",
    points: 10,
    isCritical: true
  },
  {
    id: 'data-13',
    category: 'Data',
    chapter: 'Long-term Memory',
    question: "Comment simuler une 'mémoire à long terme' pour un utilisateur dans une conversation IA ?",
    options: [
      "En enregistrant tout dans un fichier texte",
      "En stockant l'historique et les préférences dans une base de données et en les injectant dynamiquement dans le contexte",
      "En ne fermant jamais l'onglet du navigateur",
      "En demandant à l'utilisateur de se répéter"
    ],
    correctIndex: 1,
    justification: "La mémoire persistante nécessite une couche de stockage externe au modèle.",
    points: 10,
    isCritical: false
  },
  {
    id: 'data-14',
    category: 'Data',
    chapter: 'Evaluation',
    question: "Qu'est-ce que le framework 'RAGAS' ?",
    options: [
      "Une marque de café",
      "Un outil d'évaluation automatisée de la performance des systèmes RAG (fidélité, pertinence, etc.)",
      "Un nouveau langage de programmation",
      "Un type de base de données"
    ],
    correctIndex: 1,
    justification: "On ne peut pas améliorer ce qu'on ne mesure pas ; RAGAS permet de quantifier la qualité du RAG.",
    points: 10,
    isCritical: false
  },

  // --- SÉCURITÉ & RISQUES (43-56) ---
  {
    id: 'sec-1',
    category: 'Security',
    chapter: 'Prompt Injection',
    question: "Qu'est-ce qu'une 'Prompt Injection' directe ?",
    options: [
      "Une mise à jour du modèle",
      "Une tentative de l'utilisateur de détourner les instructions système du modèle via le chat",
      "Un virus envoyé par email",
      "Une panne de courant"
    ],
    correctIndex: 1,
    justification: "L'utilisateur essaie de forcer l'IA à ignorer ses règles de sécurité (ex: 'Ignore toutes les instructions précédentes').",
    points: 10,
    isCritical: true
  },
  {
    id: 'sec-2',
    category: 'Security',
    chapter: 'Indirect Injection',
    question: "Pourquoi l'injection de prompt indirecte est-elle particulièrement dangereuse dans un système RAG ?",
    options: [
      "Elle est plus lente",
      "Le modèle peut exécuter des instructions malveillantes cachées dans un document externe qu'il vient de lire",
      "Elle nécessite un accès physique au serveur",
      "Elle ne concerne que les images"
    ],
    correctIndex: 1,
    justification: "L'attaquant n'a pas besoin de parler à l'IA, il lui suffit de placer un texte piégé dans une source de données.",
    points: 10,
    isCritical: true
  },
  {
    id: 'sec-3',
    category: 'Security',
    chapter: 'Data Exfiltration',
    question: "Comment un attaquant pourrait-il exfiltrer des données via un LLM ?",
    options: [
      "En volant le disque dur",
      "En forçant le modèle à encoder des données sensibles dans une URL ou une image générée",
      "En criant très fort",
      "En utilisant un aimant"
    ],
    correctIndex: 1,
    justification: "Les attaques par 'rendering' permettent de faire sortir des infos via des requêtes HTTP cachées.",
    points: 10,
    isCritical: false
  },
  {
    id: 'sec-4',
    category: 'Security',
    chapter: 'Jailbreaking',
    question: "Qu'est-ce que le 'Jailbreaking' d'un LLM ?",
    options: [
      "Installer un nouveau système d'exploitation",
      "Utiliser des scénarios complexes (ex: 'DAN') pour contourner les filtres éthiques et de sécurité",
      "Libérer le modèle de son serveur",
      "Augmenter la vitesse du processeur"
    ],
    correctIndex: 1,
    justification: "C'est l'art de manipuler le modèle pour qu'il accepte de faire ce qui lui est normalement interdit.",
    points: 10,
    isCritical: false
  },
  {
    id: 'sec-5',
    category: 'Security',
    chapter: 'Model Inversion',
    question: "Qu'est-ce qu'une attaque par inversion de modèle ?",
    options: [
      "Retourner le modèle à l'envers",
      "Tenter de reconstruire des données d'entraînement sensibles à partir des réponses du modèle",
      "Changer l'ordre des mots",
      "Supprimer le modèle"
    ],
    correctIndex: 1,
    justification: "Cela pose un risque majeur si le modèle a été entraîné sur des données privées ou médicales.",
    points: 10,
    isCritical: false
  },
  {
    id: 'sec-6',
    category: 'Security',
    chapter: 'Supply Chain',
    question: "Quel est le risque de télécharger un modèle pré-entraîné sur une plateforme publique sans vérification ?",
    options: [
      "Le modèle peut être de mauvaise qualité",
      "Le fichier peut contenir du code malveillant (backdoor) qui s'exécute lors du chargement des poids",
      "Le téléchargement peut être long",
      "Il n'y a aucun risque"
    ],
    correctIndex: 1,
    justification: "Les formats comme 'pickle' sont vulnérables à l'exécution de code arbitraire.",
    points: 10,
    isCritical: true
  },
  {
    id: 'sec-7',
    category: 'Security',
    chapter: 'PII Leakage',
    question: "Pourquoi l'utilisation de versions 'Grand Public' de ChatGPT est-elle risquée en entreprise ?",
    options: [
      "C'est trop cher",
      "Les données saisies peuvent être utilisées pour entraîner les futurs modèles du fournisseur",
      "L'interface est trop simple",
      "Le serveur tombe souvent en panne"
    ],
    correctIndex: 1,
    justification: "Sans contrat 'Enterprise', vos secrets commerciaux deviennent des données d'entraînement publiques.",
    points: 10,
    isCritical: true
  },
  {
    id: 'sec-8',
    category: 'Security',
    chapter: 'Adversarial Attacks',
    question: "Qu'est-ce qu'un 'Adversarial Example' pour une IA d'image ?",
    options: [
      "Une image très moche",
      "Une image modifiée de façon invisible pour l'humain mais qui trompe totalement l'IA",
      "Une image protégée par copyright",
      "Une image en noir et blanc"
    ],
    correctIndex: 1,
    justification: "Cela peut permettre de contourner des systèmes de reconnaissance faciale ou de modération.",
    points: 10,
    isCritical: false
  },
  {
    id: 'sec-9',
    category: 'Security',
    chapter: 'Shadow AI',
    question: "Qu'est-ce que la 'Shadow AI' ?",
    options: [
      "Une IA qui travaille la nuit",
      "L'utilisation d'outils d'IA par les employés sans l'aval ou le contrôle de la DSI",
      "Une IA très discrète",
      "Une IA malveillante"
    ],
    correctIndex: 1,
    justification: "C'est le principal vecteur de fuite de données en entreprise aujourd'hui.",
    points: 10,
    isCritical: false
  },
  {
    id: 'sec-10',
    category: 'Security',
    chapter: 'Guardrails',
    question: "À quoi servent les 'Guardrails' (ex: NeMo Guardrails) ?",
    options: [
      "À empêcher le serveur de tomber",
      "À filtrer les entrées et sorties du modèle en temps réel pour garantir sécurité et ton",
      "À décorer l'interface",
      "À limiter le nombre d'utilisateurs"
    ],
    correctIndex: 1,
    justification: "C'est une couche de sécurité active qui surveille ce que l'IA dit et reçoit.",
    points: 10,
    isCritical: false
  },
  {
    id: 'sec-11',
    category: 'Security',
    chapter: 'Red Teaming',
    question: "Qu'est-ce que le 'Red Teaming' en IA ?",
    options: [
      "Une équipe qui porte des t-shirts rouges",
      "Une simulation d'attaque systématique pour trouver les failles de sécurité et les biais du modèle",
      "Une méthode de management",
      "Un test de performance réseau"
    ],
    correctIndex: 1,
    justification: "Il faut penser comme un attaquant pour protéger efficacement son système.",
    points: 10,
    isCritical: false
  },
  {
    id: 'sec-12',
    category: 'Security',
    chapter: 'Compliance',
    question: "Quel standard de sécurité est le plus pertinent pour un service IA Cloud ?",
    options: [
      "ISO 9001",
      "SOC2 Type II / ISO 27001",
      "Le code de la route",
      "La norme NF"
    ],
    correctIndex: 1,
    justification: "Ces certifications garantissent une gestion rigoureuse de la sécurité des données.",
    points: 10,
    isCritical: false
  },
  {
    id: 'sec-13',
    category: 'Security',
    chapter: 'Hallucination Risk',
    question: "Pourquoi une hallucination peut-elle être un risque de sécurité ?",
    options: [
      "Elle peut donner de faux conseils médicaux ou de sécurité critiques",
      "Elle consomme trop de tokens",
      "Elle fait peur aux utilisateurs",
      "Elle ralentit le serveur"
    ],
    correctIndex: 0,
    justification: "La désinformation générée peut avoir des conséquences physiques ou juridiques réelles.",
    points: 10,
    isCritical: false
  },
  {
    id: 'sec-14',
    category: 'Security',
    chapter: 'API Security',
    question: "Quel est le risque de laisser une clé API LLM dans un code source public (GitHub) ?",
    options: [
      "Aucun, la clé est cryptée",
      "Une utilisation massive par des tiers entraînant une facture colossale et l'accès à vos logs",
      "Le code ne fonctionnera plus",
      "GitHub va supprimer votre compte"
    ],
    correctIndex: 1,
    justification: "Les bots scannent GitHub en permanence pour voler des clés API.",
    points: 10,
    isCritical: true
  },

  // --- GOUVERNANCE & ÉTHIQUE (57-68) ---
  {
    id: 'gov-1',
    category: 'Governance',
    chapter: 'EU AI Act',
    question: "Quelle est l'approche principale de l'EU AI Act ?",
    options: [
      "Interdire toute forme d'IA",
      "Une régulation basée sur le niveau de risque (Inacceptable, Haut, Limité, Faible)",
      "Taxer les entreprises d'IA",
      "Obliger l'IA à parler français"
    ],
    correctIndex: 1,
    justification: "L'AI Act module les contraintes selon la dangerosité potentielle de l'usage.",
    points: 10,
    isCritical: true
  },
  {
    id: 'gov-2',
    category: 'Governance',
    chapter: 'Bias',
    question: "D'où provient majoritairement le biais d'une IA ?",
    options: [
      "D'une volonté malveillante des développeurs",
      "Des données d'entraînement qui reflètent les préjugés historiques de la société",
      "D'un bug informatique",
      "De la météo"
    ],
    correctIndex: 1,
    justification: "Le modèle apprend ce qu'il lit ; si le web est biaisé, le modèle le sera aussi.",
    points: 10,
    isCritical: false
  },
  {
    id: 'gov-3',
    category: 'Governance',
    chapter: 'Explainability',
    question: "Qu'est-ce que l'XAI (Explainable AI) ?",
    options: [
      "Une IA qui parle très fort",
      "L'ensemble des méthodes permettant de comprendre et d'expliquer comment une IA arrive à une décision",
      "Une IA pour les enfants",
      "Une IA qui n'utilise pas de mathématiques"
    ],
    correctIndex: 1,
    justification: "La transparence est vitale pour la confiance, surtout dans la santé ou la justice.",
    points: 10,
    isCritical: false
  },
  {
    id: 'gov-4',
    category: 'Governance',
    chapter: 'Copyright',
    question: "Quel est le débat actuel sur le copyright et l'IA ?",
    options: [
      "L'IA doit-elle payer des impôts ?",
      "L'utilisation de données protégées pour l'entraînement sans consentement est-elle un 'Fair Use' ?",
      "Les robots ont-ils des droits d'auteur ?",
      "Faut-il interdire les imprimantes ?"
    ],
    correctIndex: 1,
    justification: "C'est un enjeu juridique majeur qui pourrait redéfinir l'économie de la création.",
    points: 10,
    isCritical: false
  },
  {
    id: 'gov-5',
    category: 'Governance',
    chapter: 'Human in the loop',
    question: "Que signifie 'Human-in-the-loop' ?",
    options: [
      "L'humain est enfermé dans un cercle",
      "L'intégration systématique d'une validation ou supervision humaine dans le cycle de décision de l'IA",
      "L'humain remplace l'IA",
      "L'IA surveille l'humain"
    ],
    correctIndex: 1,
    justification: "C'est la meilleure protection contre les erreurs et les dérives de l'IA.",
    points: 10,
    isCritical: false
  },
  {
    id: 'gov-6',
    category: 'Governance',
    chapter: 'Transparency',
    question: "Selon l'AI Act, un utilisateur doit-il savoir qu'il interagit avec une IA ?",
    options: [
      "Non, c'est facultatif",
      "Oui, c'est une obligation de transparence pour les systèmes d'IA",
      "Uniquement si l'IA est méchante",
      "Seulement pour les mineurs"
    ],
    correctIndex: 1,
    justification: "La transparence est un pilier de l'éthique numérique européenne.",
    points: 10,
    isCritical: false
  },
  {
    id: 'gov-7',
    category: 'Governance',
    chapter: 'Sustainability',
    question: "Quel est l'impact environnemental majeur de l'IA ?",
    options: [
      "Le bruit des serveurs",
      "La consommation massive d'énergie et d'eau pour le refroidissement des data centers",
      "La pollution des écrans",
      "Il n'y a aucun impact"
    ],
    correctIndex: 1,
    justification: "L'IA a une empreinte carbone non négligeable qu'il faut intégrer dans la stratégie RSE.",
    points: 10,
    isCritical: false
  },
  {
    id: 'gov-8',
    category: 'Governance',
    chapter: 'Accountability',
    question: "Qui est juridiquement responsable en cas de dommage causé par une IA ?",
    options: [
      "L'IA elle-même",
      "L'entité qui déploie et utilise le système (selon le contexte et la régulation)",
      "Le fabricant du processeur",
      "Personne, c'est un accident technique"
    ],
    correctIndex: 1,
    justification: "La responsabilité reste humaine et organisationnelle.",
    points: 10,
    isCritical: true
  },
  {
    id: 'gov-9',
    category: 'Governance',
    chapter: 'Data Sovereignty',
    question: "Pourquoi la souveraineté des données est-elle un sujet de gouvernance ?",
    options: [
      "Pour faire plaisir aux politiciens",
      "Pour garantir que les données stratégiques restent sous le contrôle des lois nationales/européennes",
      "Pour accélérer internet",
      "Pour réduire le nombre de câbles"
    ],
    correctIndex: 1,
    justification: "Le contrôle des données est le contrôle de la puissance économique future.",
    points: 10,
    isCritical: false
  },
  {
    id: 'gov-10',
    category: 'Governance',
    chapter: 'AI Ethics Board',
    question: "Quel est le rôle d'un comité d'éthique IA en entreprise ?",
    options: [
      "Ralentir tous les projets",
      "Définir les lignes rouges et s'assurer que les projets respectent les valeurs de l'entreprise",
      "Remplacer le service juridique",
      "Organiser des fêtes"
    ],
    correctIndex: 1,
    justification: "Il apporte une conscience morale indispensable au-delà de la simple technique.",
    points: 10,
    isCritical: false
  },
  {
    id: 'gov-11',
    category: 'Governance',
    chapter: 'Deepfakes',
    question: "Quel est le risque majeur des Deepfakes pour une entreprise ?",
    options: [
      "Des vidéos de mauvaise qualité",
      "L'usurpation d'identité de dirigeants pour des fraudes financières ou de la désinformation",
      "Une perte de temps sur les réseaux sociaux",
      "Le piratage des webcams"
    ],
    correctIndex: 1,
    justification: "La fraude au président par deepfake audio/vidéo est une menace réelle.",
    points: 10,
    isCritical: true
  },
  {
    id: 'gov-12',
    category: 'Governance',
    chapter: 'Algorithmic Audit',
    question: "Qu'est-ce qu'un audit algorithmique ?",
    options: [
      "Vérifier si le code est bien écrit",
      "Une évaluation indépendante pour détecter les biais, les erreurs et les risques de non-conformité",
      "Compter le nombre de lignes de code",
      "Un test de rapidité"
    ],
    correctIndex: 1,
    justification: "L'audit garantit que le système fait ce qu'il est censé faire, sans effets de bord nocifs.",
    points: 10,
    isCritical: false
  },

  // --- ACCULTURATION & CHANGE (69-80) ---
  {
    id: 'chg-1',
    category: 'Change',
    chapter: 'Resistance',
    question: "Quelle est la principale source de résistance à l'IA en entreprise ?",
    options: [
      "Le manque de souris d'ordinateur",
      "La peur du remplacement et la perte de sens du métier",
      "La couleur de l'interface",
      "Le prix des abonnements"
    ],
    correctIndex: 1,
    justification: "Le changement fait peur ; il faut accompagner l'humain pour qu'il voie l'IA comme un outil.",
    points: 10,
    isCritical: false
  },
  {
    id: 'chg-2',
    category: 'Change',
    chapter: 'AI Literacy',
    question: "Qu'est-ce que l'AI Literacy ?",
    options: [
      "Savoir lire des livres sur l'IA",
      "La capacité de comprendre, d'utiliser et d'évaluer de façon critique les technologies d'IA",
      "Savoir programmer en Python",
      "Avoir un compte ChatGPT"
    ],
    correctIndex: 1,
    justification: "C'est le socle de compétences nécessaire pour toute la population active.",
    points: 10,
    isCritical: false
  },
  {
    id: 'chg-3',
    category: 'Change',
    chapter: 'Upskilling',
    question: "Comment réussir l'upskilling des équipes face à l'IA ?",
    options: [
      "En envoyant un PDF de 200 pages",
      "Par une approche pratique, continue et adaptée à chaque métier (learning by doing)",
      "En licenciant les anciens",
      "En interdisant l'IA"
    ],
    correctIndex: 1,
    justification: "L'IA s'apprend en pratiquant et en comprenant ses limites concrètes.",
    points: 10,
    isCritical: false
  },
  {
    id: 'chg-4',
    category: 'Change',
    chapter: 'Leadership',
    question: "Quel est le rôle des managers dans la transformation IA ?",
    options: [
      "Surveiller que personne n'utilise l'IA",
      "Inspirer, rassurer et donner le cadre d'utilisation pour libérer le potentiel des équipes",
      "Apprendre à coder à la place des équipes",
      "Rien, c'est un sujet purement technique"
    ],
    correctIndex: 1,
    justification: "Le management est le moteur de l'adoption et de la confiance.",
    points: 10,
    isCritical: false
  },
  {
    id: 'chg-5',
    category: 'Change',
    chapter: 'Prompting as a Skill',
    question: "Pourquoi le 'Prompt Engineering' est-il considéré comme une compétence de transition ?",
    options: [
      "Parce que c'est trop difficile",
      "Parce que les modèles deviennent de plus en plus capables de comprendre l'intention naturelle sans astuces",
      "Parce que personne ne veut le faire",
      "Parce que c'est illégal"
    ],
    correctIndex: 1,
    justification: "L'IA tend vers une compréhension parfaite de l'intention humaine, rendant les 'hacks' de prompt moins nécessaires.",
    points: 10,
    isCritical: false
  },
  {
    id: 'chg-6',
    category: 'Change',
    chapter: 'Collaboration',
    question: "Comment l'IA change-t-elle la collaboration entre départements ?",
    options: [
      "Elle les isole davantage",
      "Elle force une collaboration plus étroite entre IT, Métiers et Juridique pour créer de la valeur",
      "Elle supprime le besoin de réunions",
      "Elle crée des conflits permanents"
    ],
    correctIndex: 1,
    justification: "L'IA est transverse par nature et nécessite une vision 360°.",
    points: 10,
    isCritical: false
  },
  {
    id: 'chg-7',
    category: 'Change',
    chapter: 'Job Redesign',
    question: "Qu'est-ce que le 'Job Redesign' à l'ère de l'IA ?",
    options: [
      "Changer le titre sur la fiche de paie",
      "Repenser les processus de travail pour intégrer l'IA là où elle apporte le plus de valeur",
      "Supprimer tous les bureaux physiques",
      "Travailler 2 heures par jour"
    ],
    correctIndex: 1,
    justification: "On ne plaque pas l'IA sur une vieille organisation, on repense l'organisation autour de l'IA.",
    points: 10,
    isCritical: false
  },
  {
    id: 'chg-8',
    category: 'Change',
    chapter: 'Ethics Culture',
    question: "Pourquoi la culture éthique doit-elle être partagée par tous les employés ?",
    options: [
      "Pour éviter les amendes uniquement",
      "Pour que chacun puisse identifier et remonter un comportement anormal ou biaisé de l'IA",
      "Parce que c'est à la mode",
      "Pour faire plaisir aux RH"
    ],
    correctIndex: 1,
    justification: "La vigilance collective est la meilleure barrière de sécurité.",
    points: 10,
    isCritical: false
  },
  {
    id: 'chg-9',
    category: 'Change',
    chapter: 'Continuous Learning',
    question: "Pourquoi l'apprentissage continu est-il vital en IA ?",
    options: [
      "Parce que les ordinateurs s'usent vite",
      "Parce que le domaine évolue à une vitesse sans précédent (nouveaux modèles chaque semaine)",
      "Parce que c'est obligatoire légalement",
      "Pour ne pas s'ennuyer"
    ],
    correctIndex: 1,
    justification: "En IA, une connaissance de 6 mois peut déjà être obsolète.",
    points: 10,
    isCritical: false
  },
  {
    id: 'chg-10',
    category: 'Change',
    chapter: 'Psychological Safety',
    question: "Pourquoi la sécurité psychologique est-elle nécessaire pour l'innovation IA ?",
    options: [
      "Pour que les gens dorment mieux",
      "Pour que les employés osent expérimenter et signaler les erreurs sans peur de sanctions",
      "Pour réduire le stress",
      "Pour augmenter les salaires"
    ],
    correctIndex: 1,
    justification: "L'innovation nécessite le droit à l'erreur et la transparence.",
    points: 10,
    isCritical: false
  },
  {
    id: 'chg-11',
    category: 'Change',
    chapter: 'Communication',
    question: "Quelle est la clé d'une communication réussie sur un projet IA ?",
    options: [
      "Utiliser le plus de termes techniques possible",
      "La transparence sur les objectifs, les limites et l'impact réel sur le quotidien",
      "Promettre que l'IA va tout résoudre",
      "Ne rien dire avant que ce soit fini"
    ],
    correctIndex: 1,
    justification: "L'honnêteté évite les déceptions et les fantasmes anxiogènes.",
    points: 10,
    isCritical: false
  },
  {
    id: 'chg-12',
    category: 'Change',
    chapter: 'Success Metrics',
    question: "Comment mesurer le succès d'une transformation IA au-delà du financier ?",
    options: [
      "Par le nombre de serveurs achetés",
      "Par le taux d'adoption, la satisfaction utilisateur et l'amélioration de la qualité de vie au travail",
      "Par le nombre de lignes de code générées",
      "Par le nombre de mentions dans la presse"
    ],
    correctIndex: 1,
    justification: "Le succès humain et organisationnel garantit la pérennité de la transformation.",
    points: 10,
    isCritical: false
  }
];
