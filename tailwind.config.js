/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // ── Neutrals ──────────────────────────────────────────────────────
        ink:            '#0E1320',   // darkest text / headings
        'ink-light':    '#1C2333',   // secondary dark
        porcelain:      '#F7F8FA',   // page canvas (aligned to BU bg-canvas)
        'porcelain-warm': '#F0FAF4', // brand-tinted surface (BU brand-primary-soft)
        border:         '#E5E9F0',   // subtle dividers (BU border-subtle)
        'border-strong': '#CBD5E1',  // pronounced borders

        // ── Brand Primary — BU Green ───────────────────────────────────────
        // Mirrors --brand-primary / --primay-color in the parent product
        brand:          '#1a7d3e',   // primary action color
        'brand-strong': '#0f5228',   // pressed / hover dark
        'brand-mid':    '#229c4f',   // lighter hover (BU hover shade)
        'brand-soft':   '#F0FAF4',   // active background tint
        'brand-muted':  '#EAF3EC',   // table headers, subtle fills
        'brand-border': '#B8D9C3',   // border on brand-muted surfaces
        'brand-text':   '#1a5c32',   // text on brand-muted backgrounds

        // ── Gold Accent — BU Travel Gold ──────────────────────────────────
        // Mirrors --brand-gold in the parent product
        gold:           '#F4A827',   // primary accent / highlight
        'gold-light':   '#FDE68A',   // light tint
        'gold-dark':    '#C47F0A',   // pressed / text on light
        'gold-faint':   'rgba(244,168,39,0.14)', // chip / badge background
        'gold-border':  'rgba(244,168,39,0.30)', // chip border

        // ── Semantic ───────────────────────────────────────────────────────
        danger:         '#DC2626',   // errors / cancellations
        'danger-light': '#FEF2F2',   // danger backgrounds
        'danger-border':'#FECACA',   // danger borders
        success:        '#34862e',   // confirmed / available (BU --success-color)
        'success-light':'#E9FFE8',   // success backgrounds
        warning:        '#F59E0B',   // pending / warnings
        'warning-light':'#FFFBEB',   // warning backgrounds
        info:           '#0284C7',   // informational
        'info-light':   '#E6F0F3',   // info backgrounds

        // ── Legacy aliases (kept for backward-compat with existing components)
        sage:           '#1a7d3e',   // → brand (was sage green, now BU green)
        'sage-light':   '#F0FAF4',   // → brand-soft
        bordeaux:       '#9E4B4B',   // kept — distinct error/cancel accent
        'bordeaux-light':'#F5E8E8',
        ocean:          '#3E6E7E',   // kept — distinct info accent
        'ocean-light':  '#E6F0F3',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      fontSize: {
        '2xs': ['0.6875rem', { lineHeight: '1rem', letterSpacing: '0.08em' }],
      },
      boxShadow: {
        card: '0 1px 3px 0 rgba(14,19,32,0.06), 0 1px 2px -1px rgba(14,19,32,0.04)',
        modal: '0 20px 60px -12px rgba(14,19,32,0.25)',
      },
    },
  },
  plugins: [],
}
