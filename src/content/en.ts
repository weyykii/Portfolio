import type fr from './fr'
export default {
  "title": "Simon",
  "scroll": "Scroll to explore",
  "skip": "Skip to content",
  "brand": "Simon",
  "brandSub": "Portfolio",
  "nav": [
    "About",
    "Projects",
    "Thesis",
    "Contact"
  ],
  "stations": {
    "about": "About",
    "bio": "I study IT at CESI Rouen and work on site at Réseau Alliance. Between support tickets and infrastructure projects, I enjoy understanding how systems fit together.",
    "path": "Experience",
    "steps": [
      [
        "Education",
        "CESI Rouen",
        "IT studies through an apprenticeship."
      ],
      [
        "Apprenticeship",
        "Réseau Alliance",
        "On-site IT technician working directly with users and equipment."
      ],
      [
        "September 2026",
        "Systems & Networks",
        "Planned progression to a bachelor’s-level programme in systems and network administration."
      ]
    ],
    "count": [
      "projects",
      "training centre"
    ],
    "cv": "Download my CV",
    "projects": "Projects",
    "open": "View project",
    "capture": "[SCREENSHOT TO ADD]",
    "complete": "[TO COMPLETE]",
    "labels": [
      "Context",
      "My work",
      "Tools",
      "Result"
    ],
    "thesis": "Thesis",
    "summary": "Working outline: how can a local IT team document and automate routine administration? The research question, method and conclusions still need to be added.",
    "download": "Download the thesis",
    "document": "Sample PDF",
    "contact": "Contact",
    "invitation": "Let’s talk systems, networks or apprenticeships.",
    "contactNote": "Sample contact links",
    "channels": [
      "Email",
      "LinkedIn",
      "GitHub"
    ],
    "pendingTools": "Tooling to document",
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
        "category": "Inventory",
        "description": "One directory for inventory and support. GLPI uses domain identities.",
        "context": "Connect domain accounts to asset records.",
        "work": "Deploying GLPI and configuring the LDAP connection.",
        "tools": [
          "GLPI",
          "Active Directory",
          "LDAP"
        ],
        "result": "[TO COMPLETE]"
      },
      {
        "title": "Joiners & leavers",
        "category": "Automation",
        "description": "A staffing change triggers several IT tasks. Power Automate flows organise the steps.",
        "context": "Track tasks when people join or leave.",
        "work": "Organising procedures into automated workflows.",
        "tools": [
          "Power Automate"
        ],
        "result": "[TO COMPLETE]"
      },
      {
        "title": "Workstation deployment",
        "category": "Endpoints",
        "description": "New devices need the organisation’s configuration. Autopilot and Intune support initial setup.",
        "context": "Prepare Windows devices for first use.",
        "work": "Working on device enrolment and configuration profiles.",
        "tools": [
          "Windows Autopilot",
          "Microsoft Intune"
        ],
        "result": "[TO COMPLETE]"
      },
      {
        "title": "Three-node cluster",
        "category": "Virtualisation",
        "description": "Three Proxmox hosts form a cluster. The project explores managing them from one place.",
        "context": "Bring multiple hosts into one virtualisation environment.",
        "work": "Assembling the cluster and organising its three nodes.",
        "tools": [
          "Proxmox VE"
        ],
        "result": "[TO COMPLETE]"
      },
      {
        "title": "Local AI",
        "category": "AI & automation",
        "description": "Ollama runs models locally. Open WebUI and n8n connect conversations to workflows.",
        "context": "Explore a locally hosted AI stack.",
        "work": "Integrating the model runtime, interface and workflows.",
        "tools": [
          "Ollama",
          "Open WebUI",
          "n8n"
        ],
        "result": "[TO COMPLETE]"
      },
      {
        "title": "QR asset labels",
        "category": "Development",
        "description": "A QR code links a device to its inventory record. The plugin prepares labels inside GLPI.",
        "context": "Identify an on-site workstation and find its record.",
        "work": "Working on PC label generation in a GLPI plugin.",
        "tools": [
          "GLPI",
          "QR Code"
        ],
        "result": "[TO COMPLETE]"
      },
      {
        "title": "Laptop loans",
        "category": "On-site support",
        "description": "A loaned laptop temporarily changes hands. The register brings assignments and returns together.",
        "context": "Keep track of equipment lent to users.",
        "work": "Organising the tracking of checkouts and returns.",
        "tools": [],
        "result": "[TO COMPLETE]"
      }
    ]
  },
  "terminal": {
    "title": "Terminal",
    "welcome": "Welcome to Simon’s terminal.",
    "hint": "Type help to see the commands. ↑ recalls the previous command and Tab completes your input.",
    "input": "Command",
    "run": "Run",
    "output": "Command output",
    "unknown": "Unknown command. Type help to see the available commands.",
    "usage": "Usage",
    "suggestions": "Suggestions",
    "themes": {
      "light": "Light theme enabled.",
      "dark": "Dark theme enabled."
    },
    "languages": {
      "fr": "The site is in French.",
      "en": "The site is in English."
    },
    "sudo": "Nice try. Even root needs a GLPI ticket.",
    "help": {
      "help": "Show this list",
      "whoami": "Read about Simon",
      "projects": "List the projects",
      "skills": "Show the technologies",
      "cv": "Download the CV",
      "memoire": "Download the thesis",
      "contact": "Show contact links",
      "theme": "Show or change the theme",
      "lang": "Show or change the language",
      "clear": "Clear the output"
    }
  },
  "theme": [
    "Switch to dark theme",
    "Switch to light theme"
  ],
  "lang": "Passer en français",
  "langCode": "EN",
  "nextLang": "FR",
  "menu": "Main navigation",
  "barSize": {
    "label": "Navigation bar size",
    "normal": "Restore normal size",
    "compact": "Compact the navigation bar",
    "wide": "Expand the navigation bar"
  },
  "identity": "Systems & networks",
  "location": "Rouen, France",
  "year": "Portfolio / 2026",
  "tag": "Systems and network administration apprentice.",
  "actions": "I automate, deploy and secure systems.",
  "contact": "Contact me",
  "close": "Close",
  "meta": "Simon — Systems & networks portfolio",
  "socialAlt": "Simon, systems and networks portfolio.",
  "description": "Portfolio of Simon, an IT apprentice at CESI Rouen and an on-site IT technician at Réseau Alliance."
} satisfies typeof fr

