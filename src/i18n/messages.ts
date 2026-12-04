import type { DeathKind } from '../crossy/game'

export const LANGS = ['fr', 'en', 'fi'] as const
export type Lang = (typeof LANGS)[number]

export const LANG_NAMES: Record<Lang, string> = { fr: 'Français', en: 'English', fi: 'Suomi' }

const fr = {
  meta: {
    title: "Kurkkumopo · Nuit de l'Info 2026",
  },
  nav: {
    projects: 'Projets',
    challenges: 'Défis',
    team: 'Équipe',
    night: 'La nuit',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    toLight: 'Passer en mode clair',
    toDark: 'Passer en mode sombre',
    language: 'Langue',
  },
  hero: {
    badge: "NUIT DE L'INFO 2026",
    title: 'Une nuit, quatre devs et',
    words: ['des projets', 'du café', 'des merges', 'des commits'],
    lead: "Le hub de l'équipe Kurkkumopo : tous les projets construits pendant la Nuit de l'Info 2026, au même endroit.",
    ctaProjects: 'Voir les projets →',
    ctaGithub: 'Voir sur GitHub',
    bubbles: ['git push', '+1 commit', 'merge ✓', 'vroum', 'café !', '↑↑↓↓←→←→BA'],
    kartAlt: "Kurkkumopo, mascotte de l'équipe",
  },
  road: ['CAFÉ', 'BUG #42', 'TRAVAUX', 'DEPLOY', 'CAFÉ x2'],
  stats: ['membres', 'nuit', 'projets', 'cafés (estimation)'],
  projects: {
    kicker: 'PROJETS',
    title: "Ce qu'on construit pendant la nuit.",
    sub: 'Codés entre le coucher et le lever du soleil. Survole un projet pour découvrir sa stack, ouvre-le pour le dépôt et la démo.',
    label: 'PROJET',
    soonTitle: 'Bientôt',
    soonDesc: 'Le prochain projet apparaîtra ici.',
    items: [
      "Notre jeu du sujet national. Stéphane est seul dans le désert du Namib : depuis un cockpit 3D, on gère l'énergie, l'eau, les robots et les crises avec MIRA, l'IA de bord. Aussi jouable dans le terminal : curl -sL kurkkumopo.info.",
    ],
  },
  challenges: {
    kicker: 'DÉFIS',
    title: 'Les défis relevés avec MIRAGE.',
    sub: "Notre jeu du sujet national, MIRAGE, porte aussi nos cinq défis. Ouvre une carte pour lire l'énoncé.",
    label: 'DÉFI',
    open: 'Le défi →',
    items: [
      [
        'Développez façon TPS',
        'Le projet construit comme une usine Toyota : Quality Gate vert, tests, couverture, commits réguliers et amélioration continue.',
      ],
      ['GreenSkill', 'Un skill Claude qui repère et corrige le code qui surconsomme CPU, mémoire, I/O ou réseau, mesures avant et après.'],
      [
        "IA qu'à demander",
        "Un serveur MCP branché sur le jeu : une IA externe suit Stéphane depuis le QG et lui propose des ordres qu'il valide en jeu.",
      ],
      [
        'curl-moi ça',
        'Le jeu aussi dans le terminal : curl -sL kurkkumopo.info affiche le cockpit en texte et en couleurs, sur 80 colonnes.',
      ],
      [
        'Un café, deux sucres, trois erreurs dans les logs',
        'Les erreurs du code, de la base, de l’API et du serveur web journalisées, puis retrouvées en quelques clics dans Grafana.',
      ],
    ] as [string, string][],
  },
  challenges: {
    kicker: 'DÉFIS',
    title: 'Les défis relevés avec MIRAGE.',
    sub: "Notre jeu du sujet national, MIRAGE, porte aussi nos cinq défis. Ouvre une carte pour lire l'énoncé.",
    label: 'DÉFI',
    open: 'Le défi →',
    items: [
      [
        'Développez façon TPS',
        'Le projet construit comme une usine Toyota : Quality Gate vert, tests, couverture, commits réguliers et amélioration continue.',
      ],
      ['GreenSkill', 'Un skill Claude qui repère et corrige le code qui surconsomme CPU, mémoire, I/O ou réseau, mesures avant et après.'],
      [
        "IA qu'à demander",
        "Un serveur MCP branché sur le jeu : une IA externe suit Stéphane depuis le QG et lui propose des ordres qu'il valide en jeu.",
      ],
      [
        'curl-moi ça',
        'Le jeu aussi dans le terminal : curl -sL kurkkumopo.info affiche le cockpit en texte et en couleurs, sur 80 colonnes.',
      ],
      [
        'Un café, deux sucres, trois erreurs dans les logs',
        'Les erreurs du code, de la base, de l’API et du serveur web journalisées, puis retrouvées en quelques clics dans Grafana.',
      ],
    ] as [string, string][],
  },
  team: {
    kicker: 'ÉQUIPE',
    title: 'Les quatre derrière les commits.',
    agent: 'AGENT',
    roles: [
      "Créateur de l'orga, git push --force en pleine confiance",
      "High cortisol : traite n'importe quelle issue",
      'Transforme la caféine en commit',
      'Alias Gabano, le tigre du merge',
    ],
  },
  cta: {
    title: 'Les commits arrivent.',
    accent: 'Le café aussi.',
    github: 'Suivre sur GitHub →',
    projects: 'Les projets',
  },
  footer: {
    tagline: "Hub de l'équipe Kurkkumopo, Nuit de l'Info 2026.",
    event: "NUIT DE L'INFO",
    made: 'Fait avec du café · zzZ',
  },
  game: {
    kicker: "EASTER EGG · NUIT DE L'INFO 2026",
    desc: 'Traverse la nuit sans finir sous un merge. Ramasse les cafés, évite les trains de déploiement, et ne reste pas immobile : la nuit avance.',
    controls: '↑ ↓ ← → · ZQSD · SWIPE / TAP',
    play: 'Rouler ↑',
    hub: '← Hub',
    again: 'Rejouer · Espace',
    gameOver: 'GAME OVER',
    score: 'SCORE',
    record: 'RECORD',
    coffee: 'CAFÉ',
    coffees: 'CAFÉS',
    sound: 'SON',
    msgs: {
      car: ['ÉCRASÉ', 'Percuté par un merge sauvage.'],
      truck: ['ÉCRASÉ', 'Le camion de la prod ne freine pas.'],
      train: ['DÉRAILLÉ', "Le train du déploiement ne s'arrête jamais."],
      water: ['PLOUF', 'Le Kurkkumopo ne flotte pas.'],
      current: ['EMPORTÉ', "Le courant t'a sorti de la carte."],
      caught: ['RATTRAPÉ', "Trop lent : la nuit t'a rattrapé."],
    } as Record<DeathKind, [string, string]>,
  },
}

export type Messages = typeof fr

const en: Messages = {
  meta: {
    title: "Kurkkumopo · Nuit de l'Info 2026",
  },
  nav: {
    projects: 'Projects',
    challenges: 'Challenges',
    team: 'Team',
    night: 'The night',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    toLight: 'Switch to light mode',
    toDark: 'Switch to dark mode',
    language: 'Language',
  },
  hero: {
    badge: "NUIT DE L'INFO 2026",
    title: 'One night, four devs and',
    words: ['projects', 'coffee', 'merges', 'commits'],
    lead: "Team Kurkkumopo's hub: every project built during Nuit de l'Info 2026, in one place.",
    ctaProjects: 'See the projects →',
    ctaGithub: 'View on GitHub',
    bubbles: ['git push', '+1 commit', 'merge ✓', 'vroom', 'coffee!', '↑↑↓↓←→←→BA'],
    kartAlt: 'Kurkkumopo, the team mascot',
  },
  road: ['COFFEE', 'BUG #42', 'ROADWORK', 'DEPLOY', 'COFFEE x2'],
  stats: ['members', 'night', 'projects', 'coffees (estimated)'],
  projects: {
    kicker: 'PROJECTS',
    title: 'What we build overnight.',
    sub: 'Coded between sunset and sunrise. Hover a project to see its stack, open it for the repo and the demo.',
    label: 'PROJECT',
    soonTitle: 'Coming soon',
    soonDesc: 'The next project will show up here.',
    items: [
      'Our game for the national subject. Stéphane is alone in the Namib desert: from a 3D cockpit, you manage energy, water, robots and crises with MIRA, the onboard AI. Also playable in the terminal: curl -sL kurkkumopo.info.',
    ],
  },
  challenges: {
    kicker: 'CHALLENGES',
    title: 'The challenges we took on with MIRAGE.',
    sub: 'Our game for the national subject, MIRAGE, also carries our five challenges. Open a card to read the brief.',
    label: 'CHALLENGE',
    open: 'The challenge →',
    items: [
      [
        'Développez façon TPS',
        'The project built like a Toyota plant: green Quality Gate, tests, coverage, regular commits and continuous improvement.',
      ],
      ['GreenSkill', 'A Claude skill that finds and fixes code wasting CPU, memory, I/O or network, measured before and after.'],
      [
        "IA qu'à demander",
        'An MCP server wired to the game: an outside AI follows Stéphane from HQ and proposes orders he accepts in the game.',
      ],
      ['curl-moi ça', 'The game in the terminal too: curl -sL kurkkumopo.info shows the cockpit as colored text, 80 columns wide.'],
      [
        'Un café, deux sucres, trois erreurs dans les logs',
        'Errors from the code, the database, the API and the web server are logged, then found in a few clicks in Grafana.',
      ],
    ] as [string, string][],
  },
  challenges: {
    kicker: 'CHALLENGES',
    title: 'The challenges we took on with MIRAGE.',
    sub: 'Our game for the national subject, MIRAGE, also carries our five challenges. Open a card to read the brief.',
    label: 'CHALLENGE',
    open: 'The challenge →',
    items: [
      [
        'Développez façon TPS',
        'The project built like a Toyota plant: green Quality Gate, tests, coverage, regular commits and continuous improvement.',
      ],
      ['GreenSkill', 'A Claude skill that finds and fixes code wasting CPU, memory, I/O or network, measured before and after.'],
      [
        "IA qu'à demander",
        'An MCP server wired to the game: an outside AI follows Stéphane from HQ and proposes orders he accepts in the game.',
      ],
      ['curl-moi ça', 'The game in the terminal too: curl -sL kurkkumopo.info shows the cockpit as colored text, 80 columns wide.'],
      [
        'Un café, deux sucres, trois erreurs dans les logs',
        'Errors from the code, the database, the API and the web server are logged, then found in a few clicks in Grafana.',
      ],
    ] as [string, string][],
  },
  team: {
    kicker: 'TEAM',
    title: 'The four behind the commits.',
    agent: 'AGENT',
    roles: [
      'Created the org, git push --force with full confidence',
      'High cortisol: handles any issue',
      'Turns caffeine into commits',
      'A.k.a. Gabano, the tiger of merges',
    ],
  },
  cta: {
    title: 'The commits are coming.',
    accent: 'So is the coffee.',
    github: 'Follow on GitHub →',
    projects: 'The projects',
  },
  footer: {
    tagline: "Team Kurkkumopo's hub, Nuit de l'Info 2026.",
    event: "NUIT DE L'INFO",
    made: 'Made with coffee · zzZ',
  },
  game: {
    kicker: "EASTER EGG · NUIT DE L'INFO 2026",
    desc: "Cross the night without ending up under a merge. Grab the coffees, dodge the deployment trains, and don't stand still: the night is coming.",
    controls: '↑ ↓ ← → · WASD · SWIPE / TAP',
    play: 'Ride ↑',
    hub: '← Hub',
    again: 'Play again · Space',
    gameOver: 'GAME OVER',
    score: 'SCORE',
    record: 'BEST',
    coffee: 'COFFEE',
    coffees: 'COFFEES',
    sound: 'SOUND',
    msgs: {
      car: ['CRUSHED', 'Hit by a wild merge.'],
      truck: ['CRUSHED', "The prod truck doesn't brake."],
      train: ['DERAILED', 'The deployment train never stops.'],
      water: ['SPLASH', "The Kurkkumopo doesn't float."],
      current: ['SWEPT AWAY', 'The current carried you off the map.'],
      caught: ['CAUGHT', 'Too slow: the night caught up with you.'],
    } as Record<DeathKind, [string, string]>,
  },
}

const fi: Messages = {
  meta: {
    title: "Kurkkumopo · Nuit de l'Info 2026",
  },
  nav: {
    projects: 'Projektit',
    challenges: 'Haasteet',
    team: 'Tiimi',
    night: 'Yö',
    openMenu: 'Avaa valikko',
    closeMenu: 'Sulje valikko',
    toLight: 'Vaihda vaaleaan tilaan',
    toDark: 'Vaihda tummaan tilaan',
    language: 'Kieli',
  },
  hero: {
    badge: "NUIT DE L'INFO 2026",
    title: 'Yksi yö, neljä koodaria ja',
    words: ['projekteja', 'kahvia', 'mergejä', 'committeja'],
    lead: "Kurkkumopo-tiimin keskus: kaikki Nuit de l'Info 2026 -tapahtumassa rakennetut projektit yhdessä paikassa.",
    ctaProjects: 'Katso projektit →',
    ctaGithub: 'Katso GitHubissa',
    bubbles: ['git push', '+1 commit', 'merge ✓', 'brum brum', 'kahvia!', '↑↑↓↓←→←→BA'],
    kartAlt: 'Kurkkumopo, tiimin maskotti',
  },
  road: ['KAHVI', 'BUGI #42', 'TIETYÖ', 'DEPLOY', 'KAHVI x2'],
  stats: ['jäsentä', 'yö', 'projektia', 'kahvia (arvio)'],
  projects: {
    kicker: 'PROJEKTIT',
    title: 'Mitä rakennamme yön aikana.',
    sub: 'Koodattu auringonlaskun ja -nousun välillä. Vie hiiri projektin päälle nähdäksesi sen teknologiat, avaa se nähdäksesi repon ja demon.',
    label: 'PROJEKTI',
    soonTitle: 'Tulossa pian',
    soonDesc: 'Seuraava projekti ilmestyy tähän.',
    items: [
      'Peli kansalliseen aiheeseen. Stéphane on yksin Namibin autiomaassa: 3D-ohjaamosta hoidetaan energiaa, vettä, robotteja ja kriisejä MIRAn, aluksen tekoälyn, kanssa. Pelattavissa myös terminaalissa: curl -sL kurkkumopo.info.',
    ],
  },
  challenges: {
    kicker: 'HAASTEET',
    title: 'Haasteet, jotka teimme MIRAGEn kanssa.',
    sub: 'Kansallisen aiheen pelimme MIRAGE kantaa myös viittä haastettamme. Avaa kortti lukeaksesi tehtävän.',
    label: 'HAASTE',
    open: 'Haaste →',
    items: [
      [
        'Développez façon TPS',
        'Projekti rakennettu kuin Toyotan tehdas: vihreä Quality Gate, testit, kattavuus, säännölliset commitit ja jatkuva parantaminen.',
      ],
      ['GreenSkill', 'Claude-skill, joka löytää ja korjaa koodin, joka kuluttaa liikaa prosessoria, muistia, I/O:ta tai verkkoa.'],
      [
        "IA qu'à demander",
        'Peliin kytketty MCP-palvelin: ulkoinen tekoäly seuraa Stéphanea päämajasta ja ehdottaa käskyjä, jotka hän hyväksyy pelissä.',
      ],
      ['curl-moi ça', 'Peli myös terminaalissa: curl -sL kurkkumopo.info näyttää ohjaamon värillisenä tekstinä, 80 merkin levyisenä.'],
      [
        'Un café, deux sucres, trois erreurs dans les logs',
        'Koodin, tietokannan, API:n ja verkkopalvelimen virheet kirjataan ja löytyvät muutamalla klikkauksella Grafanasta.',
      ],
    ] as [string, string][],
  },
  challenges: {
    kicker: 'HAASTEET',
    title: 'Haasteet, jotka teimme MIRAGEn kanssa.',
    sub: 'Kansallisen aiheen pelimme MIRAGE kantaa myös viittä haastettamme. Avaa kortti lukeaksesi tehtävän.',
    label: 'HAASTE',
    open: 'Haaste →',
    items: [
      [
        'Développez façon TPS',
        'Projekti rakennettu kuin Toyotan tehdas: vihreä Quality Gate, testit, kattavuus, säännölliset commitit ja jatkuva parantaminen.',
      ],
      ['GreenSkill', 'Claude-skill, joka löytää ja korjaa koodin, joka kuluttaa liikaa prosessoria, muistia, I/O:ta tai verkkoa.'],
      [
        "IA qu'à demander",
        'Peliin kytketty MCP-palvelin: ulkoinen tekoäly seuraa Stéphanea päämajasta ja ehdottaa käskyjä, jotka hän hyväksyy pelissä.',
      ],
      ['curl-moi ça', 'Peli myös terminaalissa: curl -sL kurkkumopo.info näyttää ohjaamon värillisenä tekstinä, 80 merkin levyisenä.'],
      [
        'Un café, deux sucres, trois erreurs dans les logs',
        'Koodin, tietokannan, API:n ja verkkopalvelimen virheet kirjataan ja löytyvät muutamalla klikkauksella Grafanasta.',
      ],
    ] as [string, string][],
  },
  team: {
    kicker: 'TIIMI',
    title: 'Neljä tekijää committien takana.',
    agent: 'AGENTTI',
    roles: [
      'Perusti organisaation, git push --force täydellä itsevarmuudella',
      'Korkea kortisoli: hoitaa minkä tahansa issuen',
      'Muuttaa kofeiinin commiteiksi',
      'Alias Gabano, mergejen tiikeri',
    ],
  },
  cta: {
    title: 'Commitit ovat tulossa.',
    accent: 'Niin on kahvikin.',
    github: 'Seuraa GitHubissa →',
    projects: 'Projektit',
  },
  footer: {
    tagline: "Kurkkumopo-tiimin keskus, Nuit de l'Info 2026.",
    event: "NUIT DE L'INFO",
    made: 'Tehty kahvilla · zzZ',
  },
  game: {
    kicker: "EASTER EGG · NUIT DE L'INFO 2026",
    desc: 'Ylitä yö jäämättä mergen alle. Kerää kahvit, väistä deployment-junat äläkä jää paikoillesi: yö etenee.',
    controls: '↑ ↓ ← → · WASD · PYYHKÄISE / NAPAUTA',
    play: 'Aja ↑',
    hub: '← Hub',
    again: 'Pelaa uudelleen · Välilyönti',
    gameOver: 'PELI OHI',
    score: 'PISTEET',
    record: 'ENNÄTYS',
    coffee: 'KAHVI',
    coffees: 'KAHVIT',
    sound: 'ÄÄNI',
    msgs: {
      car: ['LITISTETTY', 'Villi merge törmäsi sinuun.'],
      truck: ['LITISTETTY', 'Tuotannon rekka ei jarruta.'],
      train: ['SUISTUI RAITEILTA', 'Deployment-juna ei pysähdy koskaan.'],
      water: ['PLUMPS', 'Kurkkumopo ei kellu.'],
      current: ['VIRRAN VIEMÄ', 'Virta vei sinut kartalta.'],
      caught: ['SAAVUTETTU', 'Liian hidas: yö saavutti sinut.'],
    } as Record<DeathKind, [string, string]>,
  },
}

export const MESSAGES: Record<Lang, Messages> = { fr, en, fi }
