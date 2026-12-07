export default {
  "title": "Simon",
  "scroll": "Défiler pour explorer",
  "skip": "Aller au contenu",
  "brand": "Simon",
  "brandSub": "Portfolio",
  "nav": [
    "À propos",
    "Projets",
    "Mémoire",
    "Contact"
  ],
  "stations": {
    "about": "À propos",
    "bio": "J’étudie l’informatique au CESI de Rouen et je travaille sur site chez Réseau Alliance. Entre un ticket d’assistance et un projet d’infrastructure, j’aime comprendre comment les systèmes s’articulent.",
    "path": "Parcours",
    "steps": [
      [
        "Formation",
        "CESI Rouen",
        "Études en informatique en alternance."
      ],
      [
        "Alternance",
        "Réseau Alliance",
        "Technicien IT sur site, au contact des utilisateurs et du matériel."
      ],
      [
        "Septembre 2026",
        "Systèmes & réseaux",
        "Poursuite prévue en Bac+3 Administrateur Systèmes et Réseaux."
      ]
    ],
    "count": [
      "projets",
      "école"
    ],
    "cv": "Télécharger mon CV",
    "projects": "Projets",
    "open": "Voir le projet",
    "capture": "[CAPTURE À AJOUTER]",
    "complete": "[À COMPLÉTER]",
    "labels": [
      "Contexte",
      "Ce que j’ai fait",
      "Outils",
      "Résultat"
    ],
    "thesis": "Mémoire",
    "summary": "Piste de travail provisoire : comment une équipe IT de proximité peut-elle documenter et automatiser ses tâches d’administration ? La problématique, la méthode et les conclusions restent à préciser.",
    "download": "Télécharger le mémoire",
    "document": "PDF factice",
    "contact": "Contact",
    "invitation": "Parlons systèmes, réseaux ou alternance.",
    "contactNote": "Coordonnées de démonstration",
    "channels": [
      "E-mail",
      "LinkedIn",
      "GitHub"
    ],
    "pendingTools": "Outillage à préciser",
    "tech": [
      "GLPI",
      "Active Directory",
      "Proxmox",
      "Intune",
      "Power Automate",
      "n8n",
      "Ollama"
    ],
    "links": [
      "mailto:simon@example.invalid",
      "https://www.linkedin.com/in/exemple-simon-portfolio",
      "https://github.com/exemple-simon-portfolio"
    ],
    "items": [
      {
        "title": "GLPI & Active Directory",
        "category": "Inventaire",
        "description": "Un même annuaire pour le parc et l’assistance. GLPI s’appuie sur les identités du domaine.",
        "context": "Relier les comptes du domaine aux fiches du parc.",
        "work": "Déploiement de GLPI et configuration de la liaison LDAP.",
        "tools": [
          "GLPI",
          "Active Directory",
          "LDAP"
        ],
        "result": "[À COMPLÉTER]"
      },
      {
        "title": "Arrivées & départs",
        "category": "Automatisation",
        "description": "Un mouvement de personnel déclenche plusieurs tâches IT. Des flux Power Automate en organisent les étapes.",
        "context": "Suivre les actions à effectuer à chaque arrivée et départ.",
        "work": "Organisation des procédures en flux automatisés.",
        "tools": [
          "Power Automate"
        ],
        "result": "[À COMPLÉTER]"
      },
      {
        "title": "Déploiement des postes",
        "category": "Terminaux",
        "description": "Un poste neuf doit recevoir la configuration de l’organisation. Autopilot et Intune accompagnent sa mise en service.",
        "context": "Préparer les postes Windows avant leur première utilisation.",
        "work": "Travail sur l’inscription des appareils et les profils de configuration.",
        "tools": [
          "Windows Autopilot",
          "Microsoft Intune"
        ],
        "result": "[À COMPLÉTER]"
      },
      {
        "title": "Cluster à trois nœuds",
        "category": "Virtualisation",
        "description": "Trois hôtes Proxmox forment un cluster. Le projet explore leur administration depuis un point commun.",
        "context": "Réunir plusieurs hôtes dans un environnement de virtualisation.",
        "work": "Assemblage du cluster et organisation de ses trois nœuds.",
        "tools": [
          "Proxmox VE"
        ],
        "result": "[À COMPLÉTER]"
      },
      {
        "title": "IA en local",
        "category": "IA & automatisation",
        "description": "Ollama exécute les modèles en local. Open WebUI et n8n relient la conversation aux automatisations.",
        "context": "Explorer une chaîne IA hébergée localement.",
        "work": "Intégration du moteur de modèles, de l’interface et des flux.",
        "tools": [
          "Ollama",
          "Open WebUI",
          "n8n"
        ],
        "result": "[À COMPLÉTER]"
      },
      {
        "title": "Étiquettes PC avec QR code",
        "category": "Développement",
        "description": "Un QR code rapproche le poste physique de sa fiche d’inventaire. Le plugin prépare les étiquettes depuis GLPI.",
        "context": "Identifier un poste sur site et retrouver sa fiche.",
        "work": "Travail sur la génération d’étiquettes PC dans un plugin GLPI.",
        "tools": [
          "GLPI",
          "QR Code"
        ],
        "result": "[À COMPLÉTER]"
      },
      {
        "title": "Prêts de portables",
        "category": "Support sur site",
        "description": "Un portable prêté change temporairement de main. Le suivi rassemble l’attribution et la restitution du matériel.",
        "context": "Garder une trace du matériel confié aux utilisateurs.",
        "work": "Organisation du suivi des emprunts et des retours.",
        "tools": [],
        "result": "[À COMPLÉTER]"
      }
    ]
  },
  "terminal": {
    "title": "Terminal",
    "welcome": "Bienvenue dans le terminal de Simon.",
    "hint": "Tape help pour voir les commandes. ↑ rappelle la commande précédente et Tab complète la saisie.",
    "input": "Commande",
    "run": "Exécuter",
    "output": "Résultats des commandes",
    "unknown": "Commande inconnue. Tape help pour voir les commandes disponibles.",
    "usage": "Utilisation",
    "suggestions": "Suggestions",
    "themes": {
      "light": "Thème clair activé.",
      "dark": "Thème sombre activé."
    },
    "languages": {
      "fr": "Le site est en français.",
      "en": "Le site est en anglais."
    },
    "sudo": "Bien tenté. Même root doit demander un ticket GLPI.",
    "help": {
      "help": "Afficher cette liste",
      "whoami": "Découvrir le profil de Simon",
      "projects": "Lister les projets",
      "skills": "Afficher les technologies",
      "cv": "Télécharger le CV",
      "memoire": "Télécharger le mémoire",
      "contact": "Afficher les liens de contact",
      "theme": "Afficher ou changer le thème",
      "lang": "Afficher ou changer la langue",
      "clear": "Effacer la sortie"
    }
  },
  "theme": [
    "Activer le thème sombre",
    "Activer le thème clair"
  ],
  "lang": "Switch to English",
  "langCode": "FR",
  "nextLang": "EN",
  "menu": "Navigation principale",
  "barSize": {
    "label": "Taille de la barre de navigation",
    "normal": "Rétablir la taille normale",
    "compact": "Réduire la barre",
    "wide": "Agrandir la barre"
  },
  "identity": "Systèmes & réseaux",
  "location": "Rouen, France",
  "year": "Portfolio / 2026",
  "tag": "Alternant admin systèmes et réseaux.",
  "actions": "J’automatise, je déploie, je sécurise.",
  "contact": "Me contacter",
  "close": "Fermer",
  "meta": "Simon — Portfolio systèmes & réseaux",
  "socialAlt": "Simon, portfolio systèmes et réseaux.",
  "description": "Portfolio de Simon, alternant en informatique au CESI de Rouen et technicien IT chez Réseau Alliance."
}

