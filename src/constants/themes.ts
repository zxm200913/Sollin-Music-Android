export type ColorThemeId =
  | 'apple-red'
  | 'catppuccin-mocha'
  | 'tokyo-night'
  | 'cyberpunk'
  | 'spotify-emerald'
  | 'nord-aurora'
  | 'sakura-mist'
  | 'sunset-amber'
  | 'matcha-zen'
  | 'dracula-violet'

export interface ColorThemePreset {
  id: ColorThemeId
  name: string
  enName: string
  tag: string
  previewHex: string
  secondaryHex: string
  recommendedAppearance: 'dark' | 'light'
  shades: {
    50: string
    100: string
    200: string
    300: string
    400: string
    500: string
    600: string
    700: string
    800: string
    900: string
  }
}

export const COLOR_THEMES: ColorThemePreset[] = [
  {
    id: 'apple-red',
    name: 'Apple 珊瑚红',
    enName: 'Apple Red',
    tag: '经典默认',
    previewHex: '#fa2d48',
    secondaryHex: '#ff6b81',
    recommendedAppearance: 'dark',
    shades: {
      50: '254 242 242',
      100: '254 226 226',
      200: '254 202 202',
      300: '252 165 165',
      400: '248 113 113',
      500: '250 45 72',
      600: '220 38 38',
      700: '185 28 28',
      800: '153 27 27',
      900: '127 29 29',
    },
  },
  {
    id: 'catppuccin-mocha',
    name: 'Catppuccin 薰衣草',
    enName: 'Catppuccin Mocha',
    tag: '社区顶流',
    previewHex: '#cba6f7',
    secondaryHex: '#f5c2e7',
    recommendedAppearance: 'dark',
    shades: {
      50: '250 245 255',
      100: '243 232 255',
      200: '233 213 255',
      300: '216 180 254',
      400: '203 166 247',
      500: '168 130 238',
      600: '147 97 224',
      700: '124 58 202',
      800: '101 42 168',
      900: '76 29 149',
    },
  },
  {
    id: 'tokyo-night',
    name: 'Tokyo Night 东京夜',
    enName: 'Tokyo Night',
    tag: '极客最爱',
    previewHex: '#7aa2f7',
    secondaryHex: '#bb9af7',
    recommendedAppearance: 'dark',
    shades: {
      50: '239 246 255',
      100: '219 234 254',
      200: '191 219 254',
      300: '147 197 253',
      400: '122 162 247',
      500: '93 135 245',
      600: '69 109 225',
      700: '52 84 196',
      800: '40 65 158',
      900: '30 50 122',
    },
  },
  {
    id: 'cyberpunk',
    name: '赛博霓虹青',
    enName: 'Cyberpunk Neon',
    tag: '赛博朋克',
    previewHex: '#06b6d4',
    secondaryHex: '#ec4899',
    recommendedAppearance: 'dark',
    shades: {
      50: '236 254 255',
      100: '207 250 254',
      200: '165 243 252',
      300: '103 232 249',
      400: '34 211 238',
      500: '6 182 212',
      600: '8 145 178',
      700: '14 116 144',
      800: '21 94 117',
      900: '22 78 99',
    },
  },
  {
    id: 'spotify-emerald',
    name: 'Spotify 翡翠绿',
    enName: 'Emerald Pulse',
    tag: '流媒体风',
    previewHex: '#1db954',
    secondaryHex: '#4ade80',
    recommendedAppearance: 'dark',
    shades: {
      50: '240 253 244',
      100: '220 252 231',
      200: '187 247 208',
      300: '134 239 172',
      400: '74 222 128',
      500: '29 185 84',
      600: '22 163 74',
      700: '21 128 61',
      800: '22 101 52',
      900: '20 83 45',
    },
  },
  {
    id: 'nord-aurora',
    name: 'Nord 极光蓝',
    enName: 'Nord Aurora',
    tag: '北欧极简',
    previewHex: '#5e81ac',
    secondaryHex: '#88c0d0',
    recommendedAppearance: 'dark',
    shades: {
      50: '240 247 252',
      100: '224 239 249',
      200: '193 223 242',
      300: '154 202 232',
      400: '136 192 208',
      500: '94 129 172',
      600: '76 108 150',
      700: '61 89 126',
      800: '48 70 100',
      900: '37 54 78',
    },
  },
  {
    id: 'sakura-mist',
    name: '樱花粉雾',
    enName: 'Sakura Mist',
    tag: '日系治愈',
    previewHex: '#ec4899',
    secondaryHex: '#f9a8d4',
    recommendedAppearance: 'light',
    shades: {
      50: '253 242 248',
      100: '252 231 243',
      200: '251 207 232',
      300: '249 168 212',
      400: '244 114 182',
      500: '236 72 153',
      600: '219 39 119',
      700: '190 24 93',
      800: '157 23 77',
      900: '131 24 67',
    },
  },
  {
    id: 'sunset-amber',
    name: '落日琥珀橘',
    enName: 'Sunset Amber',
    tag: '复古暖调',
    previewHex: '#f97316',
    secondaryHex: '#fbbf24',
    recommendedAppearance: 'dark',
    shades: {
      50: '255 247 237',
      100: '255 237 213',
      200: '254 215 170',
      300: '253 186 116',
      400: '251 146 60',
      500: '249 115 22',
      600: '234 88 12',
      700: '194 65 12',
      800: '154 52 18',
      900: '124 45 18',
    },
  },
  {
    id: 'matcha-zen',
    name: '森系抹茶绿',
    enName: 'Matcha Zen',
    tag: '护眼清新',
    previewHex: '#10b981',
    secondaryHex: '#6ee7b7',
    recommendedAppearance: 'light',
    shades: {
      50: '236 253 245',
      100: '209 250 229',
      200: '167 243 208',
      300: '110 231 183',
      400: '52 211 153',
      500: '16 185 129',
      600: '5 150 105',
      700: '4 120 87',
      800: '6 95 70',
      900: '6 78 59',
    },
  },
  {
    id: 'dracula-violet',
    name: 'Dracula 暗夜紫',
    enName: 'Dracula Violet',
    tag: '暗黑美学',
    previewHex: '#9333ea',
    secondaryHex: '#c084fc',
    recommendedAppearance: 'dark',
    shades: {
      50: '250 245 255',
      100: '243 232 255',
      200: '233 213 255',
      300: '216 180 254',
      400: '192 132 252',
      500: '147 51 234',
      600: '126 34 206',
      700: '107 33 168',
      800: '88 28 135',
      900: '59 7 100',
    },
  },
]

export const DEFAULT_COLOR_THEME: ColorThemeId = 'catppuccin-mocha'

export const isColorThemeId = (value: unknown): value is ColorThemeId =>
  typeof value === 'string' && COLOR_THEMES.some((item) => item.id === value)

export const getColorThemeById = (id: unknown): ColorThemePreset =>
  COLOR_THEMES.find((item) => item.id === id) || COLOR_THEMES[0]

export const applyColorTheme = (themeId: unknown): ColorThemeId => {
  const preset = getColorThemeById(themeId)
  if (typeof document !== 'undefined') {
    const root = document.documentElement
    root.setAttribute('data-color-theme', preset.id)
    root.style.setProperty('--color-primary', preset.shades[500])
    Object.entries(preset.shades).forEach(([shade, rgb]) => {
      root.style.setProperty(`--color-primary-${shade}`, rgb)
    })
  }
  return preset.id
}

export type BackgroundPresetId =
  | 'aurora-borealis'
  | 'liquid-glass'
  | 'golden-sunset'
  | 'cyberpunk-neon'
  | 'tokyo-rain'
  | 'sakura-breeze'
  | 'deep-ocean'
  | 'matcha-forest'
  | 'lofi-vinyl'
  | 'cosmic-nebula'

export interface BackgroundPresetStyle {
  baseColor: string
  gradientBackground: string
  accentBackground: string
  veilBackground: string
}

export interface BackgroundPreset {
  id: BackgroundPresetId
  name: string
  enName: string
  tag: string
  previewCss: string
  dark: BackgroundPresetStyle
  light: BackgroundPresetStyle
}

export const BACKGROUND_PRESETS: BackgroundPreset[] = [
  {
    id: 'aurora-borealis',
    name: '极光流光',
    enName: 'Aurora Borealis',
    tag: '最受欢迎',
    previewCss: 'linear-gradient(135deg, #0b132b 0%, #1c2541 42%, #0f766e 78%, #6d28d9 100%)',
    dark: {
      baseColor: '#090d1a',
      gradientBackground: 'linear-gradient(135deg, #090d1a 0%, #101935 45%, #0d2b36 100%)',
      accentBackground:
        'radial-gradient(circle at 18% 20%, rgba(45, 212, 191, 0.34), transparent 44%), radial-gradient(circle at 82% 18%, rgba(168, 85, 247, 0.30), transparent 42%), radial-gradient(circle at 60% 85%, rgba(56, 189, 248, 0.24), transparent 48%)',
      veilBackground: 'linear-gradient(180deg, rgba(6, 10, 20, 0.14) 0%, rgba(6, 10, 20, 0.28) 100%)',
    },
    light: {
      baseColor: '#eef8f9',
      gradientBackground: 'linear-gradient(135deg, #eff6ff 0%, #ecfeff 48%, #f5f3ff 100%)',
      accentBackground:
        'radial-gradient(circle at 16% 18%, rgba(45, 212, 191, 0.24), transparent 45%), radial-gradient(circle at 84% 22%, rgba(167, 139, 250, 0.24), transparent 42%), radial-gradient(circle at 55% 84%, rgba(56, 189, 248, 0.2), transparent 48%)',
      veilBackground: 'rgba(255, 255, 255, 0.18)',
    },
  },
  {
    id: 'liquid-glass',
    name: '液态玻璃',
    enName: 'Liquid Glass',
    tag: 'macOS 风',
    previewCss: 'linear-gradient(135deg, #1e293b 0%, #3b82f6 45%, #a855f7 78%, #f472b6 100%)',
    dark: {
      baseColor: '#0f172a',
      gradientBackground: 'linear-gradient(140deg, #0f172a 0%, #1e1b4b 50%, #172554 100%)',
      accentBackground:
        'radial-gradient(ellipse at 22% 15%, rgba(96, 165, 250, 0.34), transparent 46%), radial-gradient(ellipse at 78% 28%, rgba(192, 132, 252, 0.30), transparent 44%), radial-gradient(ellipse at 50% 88%, rgba(244, 114, 182, 0.22), transparent 46%)',
      veilBackground: 'linear-gradient(180deg, rgba(15, 23, 42, 0.12) 0%, rgba(15, 23, 42, 0.24) 100%)',
    },
    light: {
      baseColor: '#f1f5f9',
      gradientBackground: 'linear-gradient(140deg, #eff6ff 0%, #f5f3ff 52%, #fdf2f8 100%)',
      accentBackground:
        'radial-gradient(ellipse at 20% 16%, rgba(96, 165, 250, 0.26), transparent 45%), radial-gradient(ellipse at 80% 26%, rgba(192, 132, 252, 0.24), transparent 44%), radial-gradient(ellipse at 50% 85%, rgba(244, 114, 182, 0.18), transparent 46%)',
      veilBackground: 'rgba(255, 255, 255, 0.2)',
    },
  },
  {
    id: 'golden-sunset',
    name: '日落余晖',
    enName: 'Golden Sunset',
    tag: '治愈氛围',
    previewCss: 'linear-gradient(135deg, #2d142c 0%, #801336 45%, #c72c41 75%, #ee4540 100%)',
    dark: {
      baseColor: '#1b0f1e',
      gradientBackground: 'linear-gradient(135deg, #1b0f1e 0%, #33132b 48%, #2c1620 100%)',
      accentBackground:
        'radial-gradient(circle at 20% 20%, rgba(251, 146, 60, 0.34), transparent 44%), radial-gradient(circle at 82% 24%, rgba(244, 63, 94, 0.30), transparent 42%), radial-gradient(circle at 52% 84%, rgba(168, 85, 247, 0.24), transparent 48%)',
      veilBackground: 'linear-gradient(180deg, rgba(18, 8, 16, 0.14) 0%, rgba(18, 8, 16, 0.28) 100%)',
    },
    light: {
      baseColor: '#fff7ed',
      gradientBackground: 'linear-gradient(135deg, #fff7ed 0%, #fef2f2 50%, #fdf2f8 100%)',
      accentBackground:
        'radial-gradient(circle at 18% 20%, rgba(251, 146, 60, 0.26), transparent 44%), radial-gradient(circle at 82% 22%, rgba(244, 63, 94, 0.20), transparent 44%), radial-gradient(circle at 55% 84%, rgba(245, 158, 11, 0.18), transparent 46%)',
      veilBackground: 'rgba(255, 255, 255, 0.16)',
    },
  },
  {
    id: 'cyberpunk-neon',
    name: '赛博霓虹',
    enName: 'Cyberpunk Neon',
    tag: '赛博朋克',
    previewCss: 'linear-gradient(135deg, #09061a 0%, #3b0764 46%, #db2777 78%, #06b6d4 100%)',
    dark: {
      baseColor: '#070614',
      gradientBackground: 'linear-gradient(135deg, #070614 0%, #190933 48%, #071f2e 100%)',
      accentBackground:
        'radial-gradient(circle at 16% 22%, rgba(236, 72, 153, 0.34), transparent 42%), radial-gradient(circle at 84% 20%, rgba(6, 182, 212, 0.34), transparent 42%), radial-gradient(circle at 50% 88%, rgba(139, 92, 246, 0.26), transparent 46%)',
      veilBackground: 'linear-gradient(180deg, rgba(5, 5, 14, 0.14) 0%, rgba(5, 5, 14, 0.30) 100%)',
    },
    light: {
      baseColor: '#f5f3ff',
      gradientBackground: 'linear-gradient(135deg, #fdf2f8 0%, #f5f3ff 50%, #ecfeff 100%)',
      accentBackground:
        'radial-gradient(circle at 16% 20%, rgba(236, 72, 153, 0.20), transparent 44%), radial-gradient(circle at 84% 22%, rgba(6, 182, 212, 0.22), transparent 44%)',
      veilBackground: 'rgba(255, 255, 255, 0.2)',
    },
  },
  {
    id: 'tokyo-rain',
    name: '东京雨夜',
    enName: 'Tokyo Rain',
    tag: '都市深夜',
    previewCss: 'linear-gradient(135deg, #1a1b26 0%, #24283b 45%, #414868 75%, #7aa2f7 100%)',
    dark: {
      baseColor: '#131521',
      gradientBackground: 'linear-gradient(145deg, #131521 0%, #1a1e33 50%, #161826 100%)',
      accentBackground:
        'radial-gradient(circle at 22% 18%, rgba(122, 162, 247, 0.30), transparent 44%), radial-gradient(circle at 80% 26%, rgba(187, 154, 247, 0.26), transparent 42%), radial-gradient(circle at 65% 84%, rgba(125, 207, 255, 0.20), transparent 46%)',
      veilBackground: 'linear-gradient(180deg, rgba(12, 14, 22, 0.12) 0%, rgba(12, 14, 22, 0.26) 100%)',
    },
    light: {
      baseColor: '#eef2ff',
      gradientBackground: 'linear-gradient(145deg, #eef2ff 0%, #f1f5f9 55%, #f5f3ff 100%)',
      accentBackground:
        'radial-gradient(circle at 20% 18%, rgba(122, 162, 247, 0.24), transparent 44%), radial-gradient(circle at 80% 24%, rgba(187, 154, 247, 0.22), transparent 44%)',
      veilBackground: 'rgba(255, 255, 255, 0.18)',
    },
  },
  {
    id: 'sakura-breeze',
    name: '樱花微风',
    enName: 'Sakura Breeze',
    tag: '二次元/日系',
    previewCss: 'linear-gradient(135deg, #fbcfe8 0%, #f472b6 48%, #c084fc 85%, #818cf8 100%)',
    dark: {
      baseColor: '#221321',
      gradientBackground: 'linear-gradient(135deg, #221321 0%, #341932 50%, #241830 100%)',
      accentBackground:
        'radial-gradient(circle at 20% 20%, rgba(244, 114, 182, 0.32), transparent 45%), radial-gradient(circle at 82% 24%, rgba(192, 132, 252, 0.28), transparent 44%), radial-gradient(circle at 48% 85%, rgba(251, 207, 232, 0.18), transparent 46%)',
      veilBackground: 'linear-gradient(180deg, rgba(24, 12, 24, 0.12) 0%, rgba(24, 12, 24, 0.26) 100%)',
    },
    light: {
      baseColor: '#fdf2f8',
      gradientBackground: 'linear-gradient(135deg, #fdf2f8 0%, #fce7f3 50%, #f3e8ff 100%)',
      accentBackground:
        'radial-gradient(circle at 20% 18%, rgba(244, 114, 182, 0.24), transparent 45%), radial-gradient(circle at 82% 25%, rgba(192, 132, 252, 0.22), transparent 44%)',
      veilBackground: 'rgba(255, 255, 255, 0.18)',
    },
  },
  {
    id: 'deep-ocean',
    name: '深海静谧',
    enName: 'Deep Ocean',
    tag: '沉浸专注',
    previewCss: 'linear-gradient(135deg, #020617 0%, #0f172a 42%, #0369a1 78%, #0ea5e9 100%)',
    dark: {
      baseColor: '#050e1c',
      gradientBackground: 'linear-gradient(145deg, #050e1c 0%, #0a1f38 52%, #071929 100%)',
      accentBackground:
        'radial-gradient(circle at 18% 22%, rgba(14, 165, 233, 0.30), transparent 44%), radial-gradient(circle at 82% 26%, rgba(56, 189, 248, 0.24), transparent 42%), radial-gradient(circle at 52% 88%, rgba(20, 184, 166, 0.22), transparent 48%)',
      veilBackground: 'linear-gradient(180deg, rgba(4, 10, 20, 0.12) 0%, rgba(4, 10, 20, 0.26) 100%)',
    },
    light: {
      baseColor: '#f0f9ff',
      gradientBackground: 'linear-gradient(145deg, #f0f9ff 0%, #e0f2fe 52%, #ecfeff 100%)',
      accentBackground:
        'radial-gradient(circle at 20% 20%, rgba(14, 165, 233, 0.22), transparent 45%), radial-gradient(circle at 80% 24%, rgba(20, 184, 166, 0.18), transparent 45%)',
      veilBackground: 'rgba(255, 255, 255, 0.18)',
    },
  },
  {
    id: 'matcha-forest',
    name: '抹茶森语',
    enName: 'Matcha Forest',
    tag: '护眼森系',
    previewCss: 'linear-gradient(135deg, #052e16 0%, #065f46 46%, #10b981 82%, #a7f3d0 100%)',
    dark: {
      baseColor: '#071a13',
      gradientBackground: 'linear-gradient(135deg, #071a13 0%, #0d2b20 50%, #09211b 100%)',
      accentBackground:
        'radial-gradient(circle at 20% 20%, rgba(16, 185, 129, 0.28), transparent 44%), radial-gradient(circle at 82% 26%, rgba(52, 211, 153, 0.22), transparent 42%), radial-gradient(circle at 55% 86%, rgba(110, 231, 183, 0.16), transparent 46%)',
      veilBackground: 'linear-gradient(180deg, rgba(6, 18, 12, 0.12) 0%, rgba(6, 18, 12, 0.26) 100%)',
    },
    light: {
      baseColor: '#ecfdf5',
      gradientBackground: 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 50%, #f0fdf4 100%)',
      accentBackground:
        'radial-gradient(circle at 20% 18%, rgba(16, 185, 129, 0.22), transparent 44%), radial-gradient(circle at 80% 24%, rgba(52, 211, 153, 0.18), transparent 44%)',
      veilBackground: 'rgba(255, 255, 255, 0.18)',
    },
  },
  {
    id: 'lofi-vinyl',
    name: '黑胶暖调',
    enName: 'Lo-Fi Vinyl',
    tag: '复古爵士',
    previewCss: 'linear-gradient(135deg, #1c1410 0%, #451a03 45%, #92400e 78%, #d97706 100%)',
    dark: {
      baseColor: '#16110d',
      gradientBackground: 'linear-gradient(135deg, #16110d 0%, #291c12 52%, #1d1510 100%)',
      accentBackground:
        'radial-gradient(circle at 22% 20%, rgba(245, 158, 11, 0.28), transparent 44%), radial-gradient(circle at 80% 26%, rgba(217, 119, 6, 0.24), transparent 42%), radial-gradient(circle at 50% 85%, rgba(180, 83, 9, 0.22), transparent 46%)',
      veilBackground: 'linear-gradient(180deg, rgba(16, 11, 8, 0.14) 0%, rgba(16, 11, 8, 0.28) 100%)',
    },
    light: {
      baseColor: '#fffbeb',
      gradientBackground: 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 50%, #ffedd5 100%)',
      accentBackground:
        'radial-gradient(circle at 20% 20%, rgba(245, 158, 11, 0.22), transparent 45%), radial-gradient(circle at 80% 26%, rgba(251, 146, 60, 0.18), transparent 45%)',
      veilBackground: 'rgba(255, 255, 255, 0.18)',
    },
  },
  {
    id: 'cosmic-nebula',
    name: '星云漫游',
    enName: 'Cosmic Nebula',
    tag: '深空质感',
    previewCss: 'linear-gradient(135deg, #090517 0%, #311042 42%, #6b21a8 72%, #db2777 100%)',
    dark: {
      baseColor: '#0b0617',
      gradientBackground: 'linear-gradient(140deg, #0b0617 0%, #1e0b36 48%, #150c2e 100%)',
      accentBackground:
        'radial-gradient(circle at 18% 20%, rgba(168, 85, 247, 0.34), transparent 44%), radial-gradient(circle at 84% 22%, rgba(236, 72, 153, 0.28), transparent 42%), radial-gradient(circle at 55% 86%, rgba(99, 102, 241, 0.26), transparent 48%)',
      veilBackground: 'linear-gradient(180deg, rgba(8, 4, 18, 0.14) 0%, rgba(8, 4, 18, 0.28) 100%)',
    },
    light: {
      baseColor: '#faf5ff',
      gradientBackground: 'linear-gradient(140deg, #faf5ff 0%, #f3e8ff 50%, #fdf2f8 100%)',
      accentBackground:
        'radial-gradient(circle at 20% 20%, rgba(168, 85, 247, 0.22), transparent 44%), radial-gradient(circle at 80% 24%, rgba(236, 72, 153, 0.20), transparent 44%)',
      veilBackground: 'rgba(255, 255, 255, 0.18)',
    },
  },
]

export const DEFAULT_BACKGROUND_PRESET: BackgroundPresetId = 'aurora-borealis'

export const isBackgroundPresetId = (value: unknown): value is BackgroundPresetId =>
  typeof value === 'string' && BACKGROUND_PRESETS.some((item) => item.id === value)

export const getBackgroundPresetById = (id: unknown): BackgroundPreset =>
  BACKGROUND_PRESETS.find((item) => item.id === id) || BACKGROUND_PRESETS[0]
