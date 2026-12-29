<template>
  <main :style="s.page">
    <div :style="s.variantBadge">{{ sdkVariation ? 'b' : 'control' }} — /demo-sdk</div>
    <div :style="s.pill">SDK EXPERIMENT · CONTENT + STYLE</div>
    <h1 :style="s.h1">Same URL.<br />Different content.</h1>
    <p :style="s.subtitle">
      <code :style="s.code">getKorylaVariant()</code> runs server-side during SSR.
      The variant is assigned before any HTML is sent — same URL, different content, zero flicker.
    </p>

    <div :style="s.sdkBox">
      <p :style="s.sdkHeadline">{{ sdkVariation ? 'Stop guessing. Start winning.' : 'The fastest way to A/B test.' }}</p>
      <p :style="s.sdkSub">{{ sdkVariation ? 'Run your first experiment in minutes, not weeks.' : 'No flicker. No latency. Just results.' }}</p>
      <a href="/thank-you" :style="sdkVariation ? s.btnFilled : s.btnOutline">{{ sdkVariation ? 'Make it happen →' : 'Get started →' }}</a>
      <p :style="s.btnLabel">SDK: {{ sdkVariation ? 'variation-1' : 'control' }}</p>
    </div>

    <div :style="s.box">
      <p :style="s.boxTitle">Try both variants</p>
      <div :style="s.links">
        <a href="/demo-sdk" :style="s.link">Control</a>
        <a href="/demo-sdk?utm_koryla=variation-1" :style="s.linkFilled">Variation-1 →</a>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
import { getKorylaVariant } from '@koryla/vue'

const route = useRoute()
const config = useRuntimeConfig()
const headers = useRequestHeaders(['cookie'])

const result = await getKorylaVariant(
  config.korylaSDKExperimentId,
  headers.cookie ?? '',
  { apiKey: config.korylaApiKey, apiUrl: config.korylaApiUrl },
  useRequestURL().href,
)

// utm_koryla=variation-1 overrides via DB override_assignment rule; else use experiment result
const sdkVariation = route.query.utm_koryla === 'variation-1' || result?.variant?.name === 'variant-b'

if (result?.isNewAssignment) {
  const event = useRequestEvent()
  if (event) {
    const expires = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toUTCString()
    appendResponseHeader(event, 'Set-Cookie',
      `${result.cookieName}=${result.variantId}; Path=/; Expires=${expires}; SameSite=Lax`)
  }
}

const s = {
  page:        { maxWidth: '720px', margin: '0 auto', padding: '80px 40px', textAlign: 'center' as const },
  variantBadge:{ display: 'inline-block', marginBottom: '16px', background: '#C7C4BE', color: '#4A5868', fontSize: '11px', fontWeight: 700, padding: '4px 10px', borderRadius: 0, letterSpacing: '.5px', fontFamily: 'Geist Mono, ui-monospace, monospace' },
  pill:        { display: 'inline-block', background: '#E4E7FF', color: '#3D49C4', fontSize: '11px', fontWeight: 700, padding: '5px 12px', borderRadius: 0, marginBottom: '24px', letterSpacing: '.5px', fontFamily: 'Geist Mono, ui-monospace, monospace' },
  h1:          { fontSize: 'clamp(32px,5vw,52px)', fontWeight: 600, letterSpacing: '-1.5px', color: '#0F2235', marginBottom: '16px', lineHeight: 1.1 },
  subtitle:    { fontSize: '17px', color: '#4A5868', maxWidth: '480px', margin: '0 auto 40px', lineHeight: 1.6 },
  code:        { background: '#F5EDE0', padding: '2px 6px', borderRadius: 0, fontSize: '14px' },
  sdkBox:      { background: '#F5EDE0', border: '1px solid #C7C4BE', borderRadius: 0, padding: '28px 32px', marginBottom: '32px', display: 'flex', flexDirection: 'column' as const, gap: '8px', textAlign: 'left' as const },
  sdkHeadline: { fontSize: '22px', fontWeight: 600, color: '#0F2235', letterSpacing: '-0.5px', margin: 0 },
  sdkSub:      { fontSize: '14px', color: '#4A5868', margin: 0, marginBottom: '8px' },
  btnFilled:   { display: 'inline-block', background: '#7C89FF', color: '#0F2235', padding: '14px 32px', borderRadius: 0, fontWeight: 700, fontSize: '15px', textDecoration: 'none', alignSelf: 'flex-start' as const },
  btnOutline:  { display: 'inline-block', background: 'transparent', color: '#3D49C4', padding: '14px 32px', borderRadius: 0, fontWeight: 700, fontSize: '15px', textDecoration: 'none', border: '2px solid #7C89FF', alignSelf: 'flex-start' as const },
  btnLabel:    { fontSize: '12px', color: '#5F6B79', margin: 0 },
  box:         { background: '#EDE4D5', border: '1px solid #C7C4BE', borderRadius: 0, padding: '24px', textAlign: 'left' as const },
  boxTitle:    { fontSize: '12px', fontWeight: 700, color: '#5F6B79', textTransform: 'uppercase' as const, letterSpacing: '.5px', fontFamily: 'Geist Mono, ui-monospace, monospace', marginBottom: '12px' },
  links:       { display: 'flex', gap: '12px', flexWrap: 'wrap' as const },
  link:        { fontSize: '13px', color: '#0F2235', background: '#FBF7EF', border: '1px solid #C7C4BE', padding: '6px 14px', borderRadius: 0, textDecoration: 'none', fontWeight: 500 },
  linkFilled:  { fontSize: '13px', color: '#0F2235', background: '#7C89FF', padding: '6px 14px', borderRadius: 0, textDecoration: 'none', fontWeight: 500 },
}
</script>
