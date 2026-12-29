<template>
  <!-- Variant B -->
  <main v-if="isVariantB" :style="sb.page">
    <div :style="sb.variantBadge">b — /hero</div>
    <div :style="sb.grid">
      <div>
        <div :style="sb.pill">
          <span :style="sb.dot" />
          TRUSTED BY 1,200 TEAMS · NO CREDIT CARD
        </div>
        <h1 :style="sb.h1">Build what users<br /><span :style="sb.accent">actually want.</span></h1>
        <p :style="sb.subtitle">
          Run your first A/B test in under 5 minutes — no code changes,
          no flicker, no developer bottleneck. Just results.
        </p>
        <a href="/thank-you" :style="sb.btn">Get started today</a>
        <p :style="sb.footnote">No credit card required · Cancel anytime</p>
      </div>
      <div :style="sb.cards">
        <div v-for="[icon, title, desc] in features" :key="title" :style="sb.card">
          <span :style="sb.icon">{{ icon }}</span>
          <div>
            <p :style="sb.cardTitle">{{ title }}</p>
            <p :style="sb.cardDesc">{{ desc }}</p>
          </div>
        </div>
      </div>
    </div>
  </main>

  <!-- Control -->
  <main v-else :style="sa.page">
    <div :style="sa.pill">SERVER-SIDE A/B TESTING · NUXT</div>
    <h1 :style="sa.h1">Ship faster<br />with data</h1>
    <p :style="sa.subtitle">
      Stop debating in meetings. Run a test, get an answer in days — not quarters.
      Koryla assigns variants server-side before HTML is sent to the browser.
    </p>
    <div :style="sa.actions">
      <a href="/thank-you" :style="sa.btnPrimary">Get started</a>
      <a href="https://koryla.com/pricing" :style="sa.btnSecondary">See pricing</a>
    </div>
    <p :style="sa.footnote">No contracts · Cancel anytime</p>
    <div :style="sa.statsBox">
      <div :style="sa.statsRow">
        <div v-for="[val, label] in stats" :key="label" :style="sa.statCard">
          <p :style="sa.statVal">{{ val }}</p>
          <p :style="sa.statLabel">{{ label }}</p>
        </div>
      </div>
      <div :style="sa.bar" />
    </div>
    <div :style="sa.variantBadge">control — /hero</div>
  </main>
</template>

<script lang="ts">
const stats = [['12,400', 'Tests run'], ['23%', 'Avg. uplift'], ['4.2 days', 'To significance']]
const features = [
  ['⚡', 'Zero flicker', 'Variants are assigned before the browser renders anything.'],
  ['🔒', 'No client JS', "Works entirely server-side — ad blockers can't interfere."],
  ['📊', 'Live results', 'See impressions and conversions in your dashboard in real time.'],
  ['🔌', 'Any stack', 'Next.js, Astro, Nuxt, Webflow — one API key, any platform.'],
]
const sa = {
  page:         { maxWidth: '900px', margin: '0 auto', padding: '80px 40px', textAlign: 'center' as const },
  pill:         { display: 'inline-block', background: '#E4E7FF', color: '#3D49C4', fontSize: '13px', fontWeight: 600, padding: '6px 14px', borderRadius: 0, marginBottom: '24px', letterSpacing: '.3px', fontFamily: 'Geist Mono, ui-monospace, monospace' },
  h1:           { fontSize: 'clamp(40px,6vw,72px)', fontWeight: 600, lineHeight: 1.1, letterSpacing: '-2px', marginBottom: '24px', color: '#0F2235' },
  subtitle:     { fontSize: '18px', color: '#4A5868', maxWidth: '520px', margin: '0 auto 40px', lineHeight: 1.6 },
  actions:      { display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' as const },
  btnPrimary:   { background: '#7C89FF', color: '#0F2235', padding: '14px 32px', borderRadius: 0, fontWeight: 600, fontSize: '15px', textDecoration: 'none' },
  btnSecondary: { background: '#0F2235', color: '#F5EDE0', padding: '14px 32px', borderRadius: 0, fontWeight: 600, fontSize: '15px', textDecoration: 'none' },
  footnote:     { fontSize: '13px', color: '#5F6B79', marginTop: '16px' },
  statsBox:     { marginTop: '64px', background: '#F5EDE0', border: '1px solid #C7C4BE', borderRadius: 0, padding: '32px', textAlign: 'left' as const },
  statsRow:     { display: 'flex', gap: '16px', marginBottom: '24px' },
  statCard:     { flex: 1, background: '#FBF7EF', border: '1px solid #C7C4BE', borderRadius: 0, padding: '20px' },
  statVal:      { fontSize: '28px', fontWeight: 700, color: '#0F2235', margin: 0 },
  statLabel:    { fontSize: '13px', color: '#5F6B79', marginTop: '4px', marginBottom: 0 },
  bar:          { height: '80px', background: 'linear-gradient(to right,#B9C0FF,#7C89FF,#B9C0FF)', borderRadius: 0, opacity: .4 },
  variantBadge: { display: 'inline-block', marginTop: '32px', background: '#C7C4BE', color: '#4A5868', fontSize: '11px', fontWeight: 700, padding: '4px 10px', borderRadius: 0, letterSpacing: '.5px', fontFamily: 'Geist Mono, ui-monospace, monospace' },
}
const sb = {
  page:        { maxWidth: '1100px', margin: '0 auto', padding: '80px 40px' },
  variantBadge:{ display: 'inline-block', marginBottom: '24px', background: '#C7C4BE', color: '#4A5868', fontSize: '11px', fontWeight: 700, padding: '4px 10px', borderRadius: 0, letterSpacing: '.5px', fontFamily: 'Geist Mono, ui-monospace, monospace' },
  grid:        { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '64px', alignItems: 'center' },
  pill:        { display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#E4E7FF', color: '#3D49C4', fontSize: '13px', fontWeight: 600, padding: '6px 14px', borderRadius: 0, marginBottom: '24px' },
  dot:         { width: '6px', height: '6px', background: '#22c55e', borderRadius: '50%', display: 'inline-block' },
  h1:          { fontSize: 'clamp(36px,4vw,56px)', fontWeight: 600, lineHeight: 1.1, letterSpacing: '-1.5px', marginBottom: '20px', color: '#0F2235' },
  accent:      { color: '#3D49C4' },
  subtitle:    { fontSize: '17px', color: '#3A4959', lineHeight: 1.65, marginBottom: '32px' },
  btn:         { display: 'inline-block', background: '#0F2235', color: '#fff', padding: '12px 24px', borderRadius: 0, fontWeight: 600, fontSize: '14px', textDecoration: 'none' },
  footnote:    { fontSize: '12px', color: '#5F6B79', marginTop: '10px' },
  cards:       { display: 'flex', flexDirection: 'column' as const, gap: '12px' },
  card:        { display: 'flex', gap: '16px', alignItems: 'flex-start', background: '#F5EDE0', border: '1px solid #C7C4BE', borderRadius: 0, padding: '16px 20px' },
  icon:        { fontSize: '22px' },
  cardTitle:   { fontSize: '14px', fontWeight: 700, color: '#0F2235', margin: 0 },
  cardDesc:    { fontSize: '13px', color: '#4A5868', marginTop: '2px', marginBottom: 0 },
}

export default {
  setup() {
    // useState serializes the SSR value into the Nuxt payload so the client
    // hydrates with the same value — no hydration mismatch.
    const variantPath = useState('korylaHeroVariant', () =>
      useRequestEvent()?.context?.korylaVariantPath ?? null
    )
    const isVariantB = computed(() => variantPath.value === '/hero-b')
    return { isVariantB, stats, features, sa, sb }
  },
}
</script>
