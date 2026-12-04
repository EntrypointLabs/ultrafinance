import { kitUpDownPalettes } from './catalog'
import type { KitTheme } from './catalog'
import { readableTextColorOn } from '../../lib/color'

export interface KitInstallSettings {
  accent: string
  /** Up/down colour palette id. */
  ud: string
  mode: string
  /** Corner radius in px. */
  r: number
  den: string
  /** Product, experience and layout. */
  p: string
  x: string
  o: string
}

export interface KitInstallStep {
  /** Title */
  t: string
  /** Subtitle */
  s: string
  /** Code */
  c: string
}

export interface KitInstallGuide {
  install: string
  parts: KitInstallStep[]
}

export function buildKitInstallGuide(
  theme: KitTheme,
  settings: KitInstallSettings,
  framework: string,
): KitInstallGuide {
  const themeId = theme.id
  const themeName = theme.name
  const accent = settings.accent
  const accentForeground = readableTextColorOn(accent)
  const upDown = kitUpDownPalettes[settings.ud] || [accent, '#5c5c5c']
  const isDark = settings.mode === 'dark'
  const hexDigits = function (color: string) {
    return color.slice(1).toUpperCase()
  }
  const reactUsage =
    'import { Terminal } from "@/components/ultrafinance/' +
    themeId +
    `"

export default function Trade() {
  return (
    <Terminal
      publishableKey={process.env.NEXT_PUBLIC_ULTRAFINANCE_KEY}
      market="BTC-USD"
      product="` +
    settings.p +
    `"
      experience="` +
    settings.x +
    `"
      layout="` +
    settings.o +
    `"
    />
  )
}`
  const cliInstall = 'npx ultrafinance-ui@latest add ' + themeId + ' --target ' + framework
  let installCommand: string
  let themeFile: string
  let themeSnippet: string
  let usageSnippet = reactUsage
  switch (framework) {
    case 'shadcn':
      installCommand = 'npx shadcn@latest add https://ui.ultrafinance.xyz/r/' + themeId + '.json'
      themeFile = 'app/globals.css'
      themeSnippet =
        (isDark ? '.dark' : ':root') +
        ` {
  --uf-accent: ` +
        accent +
        `;
  --uf-accent-foreground: ` +
        accentForeground +
        `;
  --uf-up: ` +
        upDown[0] +
        `;
  --uf-down: ` +
        upDown[1] +
        `;
  --radius: ` +
        settings.r +
        `px;
  --uf-density: ` +
        settings.den +
        `;
}`
      break
    case 'mui':
      installCommand = cliInstall
      themeFile = 'theme.ts'
      themeSnippet =
        `import { createTheme } from "@mui/material/styles"

export const theme = createTheme({
  palette: {
    mode: "` +
        settings.mode +
        `",
    primary: { main: "` +
        accent +
        '", contrastText: "' +
        accentForeground +
        `" },
    success: { main: "` +
        upDown[0] +
        `" },
    error: { main: "` +
        upDown[1] +
        `" },
  },
  shape: { borderRadius: ` +
        settings.r +
        ` },
})`
      break
    case 'chakra':
      installCommand = cliInstall
      themeFile = 'theme.ts'
      themeSnippet =
        `import { createSystem, defaultConfig } from "@chakra-ui/react"

export const system = createSystem(defaultConfig, {
  theme: {
    tokens: {
      colors: {
        accent: { value: "` +
        accent +
        `" },
        up: { value: "` +
        upDown[0] +
        `" },
        down: { value: "` +
        upDown[1] +
        `" },
      },
      radii: { kit: { value: "` +
        settings.r +
        `px" } },
    },
  },
})`
      break
    case 'mantine':
      installCommand = cliInstall
      themeFile = 'theme.ts'
      themeSnippet =
        `import { createTheme } from "@mantine/core"
import { generateColors } from "@mantine/colors-generator"

export const theme = createTheme({
  primaryColor: "accent",
  colors: {
    accent: generateColors("` +
        accent +
        `"),
    up: generateColors("` +
        upDown[0] +
        `"),
    down: generateColors("` +
        upDown[1] +
        `"),
  },
  defaultRadius: ` +
        settings.r +
        `,
})`
      break
    case 'antd':
      installCommand = cliInstall
      themeFile = 'app/layout.tsx'
      themeSnippet =
        `import { ConfigProvider, theme } from "antd"

<ConfigProvider
  theme={{
    algorithm: theme.` +
        (isDark ? 'darkAlgorithm' : 'defaultAlgorithm') +
        `,
    token: {
      colorPrimary: "` +
        accent +
        `",
      colorSuccess: "` +
        upDown[0] +
        `",
      colorError: "` +
        upDown[1] +
        `",
      borderRadius: ` +
        settings.r +
        `,
    },
  }}
>
  {children}
</ConfigProvider>`
      break
    case 'tailwind':
      installCommand = cliInstall
      themeFile = 'app.css'
      themeSnippet =
        `@theme {
  --color-accent: ` +
        accent +
        `;
  --color-accent-on: ` +
        accentForeground +
        `;
  --color-up: ` +
        upDown[0] +
        `;
  --color-down: ` +
        upDown[1] +
        `;
  --radius-kit: ` +
        settings.r +
        `px;
}`
      break
    case 'flutter':
      installCommand =
        `dart pub global activate ultrafinance_ui
ultrafinance_ui add ` + themeId
      themeFile = 'lib/theme.dart'
      themeSnippet =
        'final theme = Ultra' +
        themeName +
        `Theme(
  brightness: Brightness.` +
        settings.mode +
        `,
  accent: const Color(0xFF` +
        hexDigits(accent) +
        `),
  up: const Color(0xFF` +
        hexDigits(upDown[0]) +
        `),
  down: const Color(0xFF` +
        hexDigits(upDown[1]) +
        `),
  radius: ` +
        settings.r +
        `,
  density: UltraDensity.` +
        settings.den +
        `,
);`
      usageSnippet =
        themeName +
        `Terminal(
  publishableKey: const String.fromEnvironment("ULTRAFINANCE_KEY"),
  market: "BTC-USD",
  product: UltraProduct.` +
        settings.p +
        `,
  experience: UltraExperience.` +
        settings.x +
        `,
  layout: UltraLayout.` +
        settings.o +
        `,
  theme: theme,
)`
      break
    default:
      installCommand = 'https://github.com/ultrafinance/ui-swift'
      themeFile = 'Theme.swift'
      themeSnippet =
        'let theme = UltraTheme.' +
        themeId +
        `
    .colorScheme(.` +
        settings.mode +
        `)
    .accent(Color(hex: 0x` +
        hexDigits(accent) +
        `))
    .up(Color(hex: 0x` +
        hexDigits(upDown[0]) +
        `))
    .down(Color(hex: 0x` +
        hexDigits(upDown[1]) +
        `))
    .cornerRadius(` +
        settings.r +
        `)
    .density(.` +
        settings.den +
        ')'
      usageSnippet =
        themeName +
        `Terminal(
    publishableKey: Secrets.ultraFinanceKey,
    market: "BTC-USD",
    product: .` +
        settings.p +
        `,
    experience: .` +
        settings.x +
        `,
    layout: .` +
        settings.o +
        `
)
.ultraTheme(theme)`
  }
  return {
    install: installCommand,
    parts: [
      {
        t: framework === 'swift' ? 'Add the Swift package' : 'Install',
        s:
          framework === 'swift'
            ? 'File, Add Package Dependencies, then pick the Ultra' + themeName + ' product'
            : 'The source lands in your project and is yours to edit',
        c: installCommand,
      },
      {
        t: 'Theme',
        s: themeFile,
        c: themeSnippet,
      },
      {
        t: 'Use',
        s: 'Markets stream over WebSockets, orders go to the REST API',
        c: usageSnippet,
      },
    ],
  }
}
