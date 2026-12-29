<template>
  <main :style="{ ...s.page, background: '#0F2235', minHeight: '100vh' }">
    <div :style="s.badge">EDGE EXPERIMENT · VARIANT B</div>
    <h1 :style="{ ...s.h1, color: '#fff' }">You're on variant B.</h1>
    <p :style="{ ...s.subtitle, color: '#A9B6C4' }">
      You landed on <code :style="s.code">/demo-edge</code>.
      The Nitro middleware rewrote your path to <code :style="s.code">/demo-edge-b</code> internally.
      The URL in your browser never changed.
    </p>
    <div :style="s.traceBox">
      <p :style="s.traceTitle">What happened server-side</p>
      <div v-for="(step, i) in steps" :key="i" :style="s.step">
        <span :style="s.num">{{ i + 1 }}</span>
        <p :style="s.stepText">{{ step }}</p>
      </div>
    </div>
    <a href="/thank-you" :style="s.btn">Trigger a conversion →</a>
    <p :style="{ ...s.footnote, color: '#A9B6C4' }">Clear your cookies and reload to try getting the control.</p>
  </main>
</template>

<script lang="ts">
const steps = [
  'Request arrived at the Nitro server middleware for /demo-edge',
  'Middleware checked your ky_ cookie — no assignment found',
  'Random 50/50 split → you got variant B',
  'Cookie set: ky_<experiment-id>=<variant-id>',
  'event.path rewritten to /demo-edge-b — this page served instead',
]

const s = {
  page:      { maxWidth: '720px', margin: '0 auto', padding: '80px 40px' },
  badge:     { display: 'inline-block', background: 'rgba(255,255,255,0.1)', color: '#A9B6C4', fontSize: '11px', fontWeight: 700, padding: '5px 12px', borderRadius: 0, marginBottom: '24px', letterSpacing: '.5px', fontFamily: 'Geist Mono, ui-monospace, monospace' },
  h1:        { fontSize: 'clamp(32px,5vw,48px)', fontWeight: 600, letterSpacing: '-1.5px', marginBottom: '16px', lineHeight: 1.1 },
  subtitle:  { fontSize: '17px', lineHeight: 1.65, marginBottom: '40px' },
  code:      { background: 'rgba(255,255,255,0.1)', color: '#C7C4BE', padding: '2px 6px', borderRadius: 0, fontSize: '14px' },
  traceBox:  { background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 0, padding: '28px', marginBottom: '32px' },
  traceTitle:{ fontSize: '11px', fontWeight: 700, color: '#A9B6C4', textTransform: 'uppercase' as const, letterSpacing: '.5px', fontFamily: 'Geist Mono, ui-monospace, monospace', marginBottom: '16px' },
  step:      { display: 'flex', gap: '12px', alignItems: 'flex-start', marginBottom: '10px' },
  num:       { width: '22px', height: '22px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', color: '#A9B6C4', fontSize: '11px', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '1px' },
  stepText:  { fontSize: '14px', color: '#A9B6C4', lineHeight: 1.5, margin: 0 },
  btn:       { display: 'inline-block', background: '#7C89FF', color: '#0F2235', padding: '12px 28px', borderRadius: 0, fontWeight: 600, fontSize: '14px', textDecoration: 'none' },
  footnote:  { marginTop: '16px', fontSize: '12px' },
}
export default { setup: () => ({ steps, s }) }
</script>
