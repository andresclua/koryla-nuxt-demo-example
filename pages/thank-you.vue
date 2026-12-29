<template>
  <main :style="{ maxWidth: '560px', margin: '0 auto', padding: '100px 40px', textAlign: 'center' }">
    <div :style="{ width: '56px', height: '56px', borderRadius: 0, background: '#7C89FF', color: '#0F2235', fontSize: '24px', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }">✓</div>
    <h1 :style="{ fontSize: '28px', fontWeight: 600, letterSpacing: '-1px', color: '#0F2235', marginBottom: '12px' }">Conversion recorded.</h1>
    <p :style="{ fontSize: '16px', color: '#4A5868', lineHeight: 1.6, marginBottom: '40px' }">
      This page is the conversion goal. Koryla matched the conversion to your assigned variant and updated the experiment stats.
    </p>
    <div :style="{ background: '#F5EDE0', border: '1px solid #C7C4BE', borderRadius: 0, padding: '28px', textAlign: 'left', marginBottom: '32px' }">
      <p :style="{ fontSize: '11px', fontWeight: 700, color: '#3D49C4', textTransform: 'uppercase', letterSpacing: '.5px', fontFamily: 'Geist Mono, ui-monospace, monospace', marginBottom: '16px' }">What just happened</p>
      <div v-for="(text, i) in steps" :key="i" :style="{ display: 'flex', gap: '12px', alignItems: 'flex-start', marginBottom: i < steps.length - 1 ? '12px' : 0 }">
        <span :style="{ width: '22px', height: '22px', borderRadius: '50%', background: '#E4E7FF', color: '#3D49C4', fontSize: '12px', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '1px' }">{{ i + 1 }}</span>
        <p :style="{ fontSize: '14px', color: '#3A4959', lineHeight: 1.5, margin: 0 }">{{ text }}</p>
      </div>
    </div>
    <a href="/" :style="{ display: 'inline-block', background: '#7C89FF', color: '#0F2235', padding: '14px 32px', borderRadius: 0, fontWeight: 600, fontSize: '15px', textDecoration: 'none' }">
      ← Back to all demos
    </a>
    <p :style="{ marginTop: '24px', fontSize: '12px', color: '#5F6B79' }">Clear your cookies to be re-assigned to a fresh variant.</p>
  </main>
</template>

<script lang="ts">
const steps = [
  'You were assigned a variant when you first visited an experiment URL.',
  'That assignment was stored in a ky_ cookie for consistency across visits.',
  'Clicking the CTA landed you here — Koryla matched the conversion to your variant.',
]
export default { setup: () => ({ steps }) }
</script>
