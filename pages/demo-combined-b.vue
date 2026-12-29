<template>
  <main :style="s.page">
    <div :style="s.variantBadge">b — /demo-combined</div>
    <div :style="s.grid">
      <div>
        <div :style="s.pill">COMBINED EXPERIMENT · EDGE + SDK</div>
        <h1 :style="s.h1">Koryla on Nuxt —<br />two layers of control.</h1>
        <p :style="s.subtitle">
          Edge assigned you variant B (two-column layout).
          The SDK still controls the button style independently.
        </p>
        <a href="/thank-you" :style="filledButton ? s.btnFilled : s.btnOutline">Start free today</a>
        <p :style="s.btnLabel">Button: {{ filledButton ? 'SDK variant B (filled)' : 'SDK control (outlined)' }}</p>
      </div>
      <div :style="s.cards">
        <div v-for="[icon, title, desc] in features" :key="title" :style="s.card">
          <span :style="s.icon">{{ icon }}</span>
          <div>
            <p :style="s.cardTitle">{{ title }}</p>
            <p :style="s.cardDesc">{{ desc }}</p>
          </div>
        </div>
        <div :style="s.linksBox">
          <p :style="s.linksTitle">Try combinations</p>
          <div :style="s.links">
            <a href="/demo-combined" :style="s.link">Control layout</a>
            <a href="/demo-combined-b?utm_style=variation-1" :style="s.linkFilled">B layout + filled btn</a>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
const route = useRoute()
const filledButton = route.query.utm_style === 'variation-1'
const features = [
  ['🚀', 'Edge-first', 'Middleware runs before any Vue renders.'],
  ['🔬', 'SDK layer', 'Component-level control with zero extra requests.'],
  ['📈', 'Both tracked', 'Each layer records its own impressions independently.'],
]
const s = {
  page:        { maxWidth: '1000px', margin: '0 auto', padding: '80px 40px' },
  variantBadge:{ display: 'inline-block', marginBottom: '16px', background: '#C7C4BE', color: '#4A5868', fontSize: '11px', fontWeight: 700, padding: '4px 10px', borderRadius: 0, letterSpacing: '.5px', fontFamily: 'Geist Mono, ui-monospace, monospace' },
  grid:        { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '56px', alignItems: 'center' },
  pill:        { display: 'inline-block', background: '#F5EDE0', color: '#3D49C4', fontSize: '11px', fontWeight: 700, padding: '5px 12px', borderRadius: 0, marginBottom: '24px', letterSpacing: '.5px', fontFamily: 'Geist Mono, ui-monospace, monospace' },
  h1:          { fontSize: 'clamp(28px,4vw,44px)', fontWeight: 600, letterSpacing: '-1.5px', color: '#0F2235', marginBottom: '16px', lineHeight: 1.1 },
  subtitle:    { fontSize: '16px', color: '#4A5868', lineHeight: 1.65, marginBottom: '28px' },
  btnFilled:   { display: 'inline-block', background: '#7C89FF', color: '#0F2235', padding: '12px 28px', borderRadius: 0, fontWeight: 700, fontSize: '14px', textDecoration: 'none' },
  btnOutline:  { display: 'inline-block', background: 'transparent', color: '#3D49C4', padding: '12px 28px', borderRadius: 0, fontWeight: 700, fontSize: '14px', textDecoration: 'none', border: '2px solid #7C89FF' },
  btnLabel:    { fontSize: '12px', color: '#5F6B79', marginTop: '8px' },
  cards:       { display: 'flex', flexDirection: 'column' as const, gap: '12px' },
  card:        { display: 'flex', gap: '16px', alignItems: 'flex-start', background: '#F5EDE0', border: '1px solid #C7C4BE', borderRadius: 0, padding: '16px 20px' },
  icon:        { fontSize: '22px' },
  cardTitle:   { fontSize: '14px', fontWeight: 700, color: '#0F2235', margin: 0 },
  cardDesc:    { fontSize: '13px', color: '#4A5868', marginTop: '2px', marginBottom: 0 },
  linksBox:    { background: '#EDE4D5', border: '1px solid #C7C4BE', borderRadius: 0, padding: '16px 20px' },
  linksTitle:  { fontSize: '12px', fontWeight: 700, color: '#5F6B79', textTransform: 'uppercase' as const, letterSpacing: '.5px', fontFamily: 'Geist Mono, ui-monospace, monospace', marginBottom: '8px' },
  links:       { display: 'flex', gap: '8px', flexWrap: 'wrap' as const },
  link:        { fontSize: '12px', color: '#0F2235', background: '#FBF7EF', border: '1px solid #C7C4BE', padding: '5px 12px', borderRadius: 0, textDecoration: 'none' },
  linkFilled:  { fontSize: '12px', color: '#0F2235', background: '#7C89FF', padding: '5px 12px', borderRadius: 0, textDecoration: 'none' },
}
</script>
