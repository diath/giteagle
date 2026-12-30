// The single source of every color in the app, in each of its themes.
// Components read colors only through the CSS custom properties applied
// from here; raw hex values in components are rejected by ESLint.

import type { ThemeName } from '../api'

export type AccentName =
  | 'amber'
  | 'green'
  | 'red'
  | 'blue'
  | 'purple'
  | 'teal'
  | 'orange'
  | 'rose'
  | 'yellow'

/**
 * `bright` for text and highlights, `base` for icons and fills, `dim` for
 * subdued text, `muted` for tinted backgrounds. From `bright` to `muted` they
 * stand out less and less from the background.
 */
export type AccentVariant = 'bright' | 'base' | 'dim' | 'muted'

type Accents = Record<AccentName, Record<AccentVariant, string>>

type NeutralStep = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11

/** The colors of a theme that are neither a grey nor an accent. */
interface Extras {
  scrim: string
  shadow: string
  /** The background of the uncommitted changes row under the pointer. */
  pendingHover: string
  diffAddedBg: string
  diffAddedWord: string
  diffAddedGutter: string
  diffRemovedBg: string
  diffRemovedWord: string
  diffRemovedGutter: string
  diffHunkBg: string
}

interface Theme {
  /** Tells the platform how to draw the controls it draws itself, such as checkboxes. */
  scheme: 'dark' | 'light'
  /**
   * Greys from the background end to the text end: 0 is the deepest
   * background and 11 the strongest text. In a dark theme they run from dark
   * to light and in a light theme from light to dark, so the same roles fit
   * every theme. None is pure black or white.
   */
  neutral: Record<NeutralStep, string>
  accents: Accents
  extras: Extras
}

const darkAccents: Accents = {
  amber: { bright: '#f5c782', base: '#e0aa58', dim: '#b38a4d', muted: '#3a2e1f' },
  green: { bright: '#bce092', base: '#9bc46f', dim: '#7c9e58', muted: '#252f1c' },
  red: { bright: '#f5a698', base: '#e37f6e', dim: '#b8685b', muted: '#3a221e' },
  blue: { bright: '#a6c9eb', base: '#82add9', dim: '#6d91b8', muted: '#1f2a36' },
  purple: { bright: '#d6bae6', base: '#b999cf', dim: '#967ca8', muted: '#2d2534' },
  teal: { bright: '#a2decf', base: '#7cc2b2', dim: '#669e92', muted: '#1d302c' },
  orange: { bright: '#f7b58b', base: '#e49362', dim: '#ba7850', muted: '#3a271b' },
  rose: { bright: '#f2b5c9', base: '#da94ad', dim: '#b0788c', muted: '#38232b' },
  yellow: { bright: '#f0e09c', base: '#d6c576', dim: '#ada060', muted: '#333020' },
}

/** Darker than the dark themes' accents, so text in them reads on a light background. */
const lightAccents: Accents = {
  amber: { bright: '#663e06', base: '#825513', dim: '#7d6338', muted: '#f0dfbc' },
  green: { bright: '#2f4d11', base: '#42651f', dim: '#586e42', muted: '#d1e0b7' },
  red: { bright: '#822316', base: '#9c3523', dim: '#8a5850', muted: '#f0cdc3' },
  blue: { bright: '#1b426b', base: '#2e5982', dim: '#4a6582', muted: '#c9d9e9' },
  purple: { bright: '#4f316b', base: '#64457f', dim: '#706080', muted: '#e0d1ea' },
  teal: { bright: '#104e42', base: '#1c6356', dim: '#447068', muted: '#c3ded5' },
  orange: { bright: '#7a350c', base: '#94461a', dim: '#876246', muted: '#f1d1ba' },
  rose: { bright: '#752640', base: '#8c3954', dim: '#825f6d', muted: '#eecdd8' },
  yellow: { bright: '#544404', base: '#6b580c', dim: '#756d42', muted: '#efe4b9' },
}

const darkExtras: Extras = {
  scrim: 'rgba(12, 10, 8, 0.6)',
  shadow: 'rgba(8, 6, 4, 0.35)',
  pendingHover: '#403c28',
  diffAddedBg: '#1f2a19',
  diffAddedWord: '#36492a',
  diffAddedGutter: '#273520',
  diffRemovedBg: '#2d1c19',
  diffRemovedWord: '#52302a',
  diffRemovedGutter: '#382320',
  diffHunkBg: '#1c2026',
}

const themes: Record<ThemeName, Theme> = {
  // Nearly black, with greys that lean only faintly cool.
  darkBlack: {
    scheme: 'dark',
    neutral: {
      0: '#0a0a0b',
      1: '#0f0f11',
      2: '#151518',
      3: '#1c1c20',
      4: '#252529',
      5: '#323238',
      6: '#44444c',
      7: '#64646d',
      8: '#8a8a94',
      9: '#ababb4',
      10: '#e0e0e6',
      11: '#f0f0f5',
    },
    accents: darkAccents,
    extras: { ...darkExtras, scrim: 'rgba(6, 6, 7, 0.6)', shadow: 'rgba(4, 4, 5, 0.4)' },
  },
  // Lighter than Dark (Black). The backgrounds are only faintly brown; the
  // text is warmer.
  darkBrown: {
    scheme: 'dark',
    neutral: {
      0: '#0e0d0c',
      1: '#141210',
      2: '#1a1815',
      3: '#211f1c',
      4: '#2a2723',
      5: '#38342f',
      6: '#4a443e',
      7: '#6b6258',
      8: '#91877a',
      9: '#b2a89b',
      10: '#e5ddd0',
      11: '#f3ece0',
    },
    accents: darkAccents,
    extras: darkExtras,
  },
  // Warm paper, with brown text.
  lightBeige: {
    scheme: 'light',
    neutral: {
      0: '#faf6ee',
      1: '#f3ede2',
      2: '#ebe3d4',
      3: '#e4dbc9',
      4: '#dad0bc',
      5: '#cbbda4',
      6: '#b0a085',
      7: '#8e8069',
      8: '#665b4a',
      9: '#4d4538',
      10: '#2f2921',
      11: '#1e1913',
    },
    accents: lightAccents,
    extras: {
      scrim: 'rgba(52, 44, 32, 0.32)',
      shadow: 'rgba(70, 56, 36, 0.14)',
      pendingHover: '#e8dba2',
      diffAddedBg: '#e5ecd2',
      diffAddedWord: '#c9dba8',
      diffAddedGutter: '#d9e5bf',
      diffRemovedBg: '#f6e0d6',
      diffRemovedWord: '#ecc0b0',
      diffRemovedGutter: '#efd1c4',
      diffHunkBg: '#e0e3e2',
    },
  },
  // Near-white, with greys that lean only faintly cool.
  lightWhite: {
    scheme: 'light',
    neutral: {
      0: '#fcfcfd',
      1: '#f6f6f8',
      2: '#eeeef2',
      3: '#e6e6eb',
      4: '#dcdce3',
      5: '#cacad4',
      6: '#aeaeba',
      7: '#8a8a96',
      8: '#60606b',
      9: '#474750',
      10: '#27272e',
      11: '#16161b',
    },
    accents: lightAccents,
    extras: {
      scrim: 'rgba(32, 32, 40, 0.3)',
      shadow: 'rgba(30, 30, 45, 0.12)',
      pendingHover: '#e8dba2',
      diffAddedBg: '#e6f2df',
      diffAddedWord: '#c8e3b9',
      diffAddedGutter: '#d8eacd',
      diffRemovedBg: '#fae6e3',
      diffRemovedWord: '#f0c4bd',
      diffRemovedGutter: '#f4d6d1',
      diffHunkBg: '#e3e9f2',
    },
  },
}

/** The theme used when the settings name one that doesn't exist. */
const DEFAULT_THEME: ThemeName = 'darkBlack'

function rolesOf({ neutral, accents, extras }: Theme) {
  return {
    bgApp: neutral[1],
    bgSunken: neutral[0],
    bgPanel: neutral[2],
    bgRaised: neutral[3],
    bgHover: neutral[4],
    bgActive: neutral[5],
    border: neutral[5],
    borderSubtle: neutral[4],
    borderStrong: neutral[6],
    fg: neutral[10],
    fgStrong: neutral[11],
    fgMuted: neutral[9],
    fgFaint: neutral[8],
    fgDisabled: neutral[7],
    textOnAccent: neutral[0],
    scrollbar: neutral[6],
    scrollbarHover: neutral[7],
    scrim: extras.scrim,
    shadow: extras.shadow,

    accent: accents.amber.base,
    accentBright: accents.amber.bright,
    accentMuted: accents.amber.muted,
    focus: accents.amber.bright,
    hash: accents.teal.bright,
    link: accents.blue.bright,
    success: accents.green.base,
    warning: accents.yellow.base,
    warningMuted: accents.yellow.muted,
    danger: accents.red.base,
    dangerBright: accents.red.bright,
    dangerMuted: accents.red.muted,
    info: accents.blue.base,

    markerUnpushed: accents.amber.base,
    markerPushed: neutral[8],

    statusModified: accents.yellow.base,
    statusStaged: accents.green.base,
    statusAdded: accents.green.bright,
    statusDeleted: accents.red.base,
    statusRenamed: accents.blue.base,
    statusTypeChange: accents.purple.base,
    statusConflicted: accents.orange.bright,
    statusUntracked: accents.teal.base,

    pending: accents.yellow.bright,
    pendingMuted: accents.yellow.muted,
    pendingHover: extras.pendingHover,

    diffAddedBg: extras.diffAddedBg,
    diffAddedWord: extras.diffAddedWord,
    diffAddedGutter: extras.diffAddedGutter,
    diffAddedSign: accents.green.base,
    diffRemovedBg: extras.diffRemovedBg,
    diffRemovedWord: extras.diffRemovedWord,
    diffRemovedGutter: extras.diffRemovedGutter,
    diffRemovedSign: accents.red.base,
    diffHunkBg: extras.diffHunkBg,
    diffHunkFg: accents.blue.dim,
    diffGapBg: neutral[2],

    searchMatch: accents.yellow.dim,
    searchMatchCurrent: accents.orange.bright,

    syntaxComment: neutral[8],
    syntaxString: accents.green.bright,
    syntaxNumber: accents.orange.bright,
    syntaxKeyword: accents.purple.bright,
    syntaxOperator: neutral[9],
    syntaxFunction: accents.blue.bright,
    syntaxType: accents.yellow.bright,
    syntaxVariable: neutral[10],
    syntaxParameter: accents.rose.bright,
    syntaxTag: accents.rose.bright,
    syntaxAttribute: accents.amber.bright,
    syntaxConstant: accents.orange.bright,
    syntaxNamespace: accents.teal.bright,
    syntaxRegex: accents.teal.bright,
    syntaxProperty: accents.blue.base,
    syntaxHeading: accents.amber.bright,
  }
}

export type Role = keyof ReturnType<typeof rolesOf>

/** Accents used for avatar placeholders, picked by a hash of the email. */
export const avatarAccents: readonly AccentName[] = [
  'amber',
  'green',
  'red',
  'blue',
  'purple',
  'teal',
  'orange',
  'rose',
  'yellow',
]

function kebab(name: string): string {
  return name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)
}

/** The CSS variable for a role, e.g. `var(--color-bg-app)`. */
export function cssVar(role: Role): string {
  return `var(--color-${kebab(role)})`
}

/** The CSS variable for an accent, e.g. `var(--accent-amber-bright)`. */
export function accentVar(name: AccentName, variant: AccentVariant = 'base'): string {
  return `var(--accent-${name}-${variant})`
}

/**
 * Publishes the colors of `name` as CSS custom properties on `root`. Every
 * color in the app follows them, so a new theme shows at once.
 */
export function applyTheme(root: HTMLElement, name: ThemeName): void {
  // A hand-edited settings file can name a theme that doesn't exist.
  const theme = themes[name] ?? themes[DEFAULT_THEME]
  for (const [role, value] of Object.entries(rolesOf(theme))) {
    root.style.setProperty(`--color-${kebab(role)}`, value)
  }
  for (const [accentName, variants] of Object.entries(theme.accents)) {
    for (const [variant, value] of Object.entries(variants)) {
      root.style.setProperty(`--accent-${accentName}-${variant}`, value)
    }
  }
  root.style.colorScheme = theme.scheme
}
