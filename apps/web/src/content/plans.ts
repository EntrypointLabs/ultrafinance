import type { BackdropPalette } from '../components/common/GradientBackdrop'
import { PLATFORM_URL, SALES_EMAIL_URL } from '../lib/links'

export interface Plan {
  className: string
  name: string
  isPopular?: boolean
  headerTone?: 'teal' | 'violet'
  backdrop: BackdropPalette
  monthlyPrice: string
  yearlyPrice: string
  audience: string
  includesLabel: string
  features: string[]
  cta: { label: string; href: string; isPrimary?: boolean }
}

export const PLANS: Plan[] = [
  {
    className: 'p-starter',
    name: 'Starter',
    headerTone: 'teal',
    backdrop: 'p1',
    monthlyPrice: '$100',
    yearlyPrice: '$__',
    audience: 'For building and testing',
    includesLabel: 'Includes',
    features: ['Test environment', 'Simulated order books', 'Test keys and webhooks', 'Analytics and logs', 'Team roles'],
    cta: { label: 'Start in Test mode', href: PLATFORM_URL },
  },
  {
    className: 'p-growth',
    name: 'Growth',
    isPopular: true,
    backdrop: 'p3',
    monthlyPrice: '$1,000',
    yearlyPrice: '$__',
    audience: 'For live products',
    includesLabel: 'Everything in Starter, plus:',
    features: ['Live routing', 'Every asset class', 'Spot and perps', 'Managed wallets', 'KYC tiers and policies'],
    cta: { label: 'Go live', href: PLATFORM_URL, isPrimary: true },
  },
  {
    className: 'p-ent',
    name: 'Enterprise',
    headerTone: 'violet',
    backdrop: 'p5',
    monthlyPrice: 'Custom',
    yearlyPrice: 'Custom',
    audience: 'For regulated teams',
    includesLabel: 'Everything in Growth, plus:',
    features: ['SAML single sign-on', 'Custom limits', 'Regional controls', 'Dedicated support', 'Security reviews'],
    cta: { label: 'Contact sales', href: SALES_EMAIL_URL },
  },
]
