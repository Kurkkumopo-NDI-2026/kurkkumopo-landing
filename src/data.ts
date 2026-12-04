import pixel from './assets/kurkkumopo-pixel.png'
import mirage from './assets/mirage.webp'

export const GITHUB_ORG = 'https://github.com/Kurkkumopo-NDI-2026'

export interface Member {
  num: string
  name: string
  handle: string
  url: string
  avatar: string
  bg: string
  acc: string
  ink: string
}

const palettes = [
  { bg: '#f5b81c', acc: '#8a1c12', ink: '#070c18' },
  { bg: '#e23b2e', acc: '#ffe08a', ink: '#1a0604' },
  { bg: '#52c45a', acc: '#0b3a14', ink: '#06180a' },
  { bg: '#ff8a1e', acc: '#4a1600', ink: '#1a0a00' },
]

export const TEAM: Member[] = [
  ['Axel Frache', 'axelfrache'],
  ['Evan Paillard', 'Evan-Paillard'],
  ['Joris Vilardell', 'jorisvilardell'],
  ['Damien Mathieu', 'damien-mathieu1'],
].map(([name, h], i) => ({
  ...palettes[i],
  num: '0' + (i + 1),
  name,
  handle: '@' + h,
  url: 'https://github.com/' + h,
  avatar: 'https://github.com/' + h + '.png?size=400',
}))

export interface ProjectInput {
  title: string
  desc: string
  stack: string
  url: string
  banner: string
}

export interface Project extends ProjectInput {
  num: string
  size: string
  render: 'auto' | 'pixelated'
  /** carte « Bientôt » : titre et description viennent des traductions */
  placeholder?: boolean
}

// Ajouter un projet (terminé) : { title, desc, stack, url, banner: importedImage }
// desc : texte de secours, la description affichée vient des traductions (t.projects.items, même ordre)
export const ALL_PROJECTS: ProjectInput[] = [
  {
    title: 'MIRAGE',
    desc: 'Le jeu du sujet national : suivre Stéphane dans le désert du Namib depuis un cockpit 3D, avec MIRA.',
    stack: 'TypeScript · three.js · Hono · SQLite · MCP',
    url: 'https://kurkkumopo.info',
    banner: mirage,
  },
]

export const PROJECTS: Project[] = ALL_PROJECTS.length
  ? ALL_PROJECTS.map((p, i) => ({ ...p, num: String(i + 1).padStart(2, '0'), size: 'cover', render: 'auto' }))
  : ['01', '02', '03'].map((num) => ({
      num,
      title: '',
      desc: '',
      stack: '—',
      url: '#projets',
      banner: pixel,
      size: 'auto 70%',
      render: 'pixelated',
      placeholder: true,
    }))

const n = String(ALL_PROJECTS.length).padStart(2, '0')

export interface Challenge {
  num: string
  /** organisme qui propose le défi */
  by: string
  url: string
}

// Défis choisis, dans l'ordre des textes de t.challenges.items
export const CHALLENGES: Challenge[] = [
  ['Toyota Motor Manufacturing France', '01a22d66-47a5-78af-bc8f-61b1e59273e3'],
  ['Salvia Développement', '01a21f23-42c9-7c60-89c8-11ec0c8b6ee4'],
  ['Cyberg', '01a21d6c-59ac-7989-829e-9b1e89e6bf0b'],
  ['Othila Academy', '01a22bfb-7700-71ba-8812-1cc70aa7f82b'],
  ['Campus la Futaie', '01a20815-a15b-7ef3-a499-50a07046966a'],
].map(([by, id], i) => ({ num: String(i + 1).padStart(2, '0'), by, url: 'https://www.nuitdelinfo.com/defis/' + id }))

// libellés dans les traductions (t.stats), dans le même ordre
export const STATS = ['04', '01', n, '99']
