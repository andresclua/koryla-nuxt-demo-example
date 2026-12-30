<template>
  <div>
    <nav class="nav">
      <a href="/" class="nav__brand">
        <span class="mark" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="nav__brand-name">koryla</span>
        <span class="nav__brand-sep">·</span>
        <span class="nav__brand-sub">Nuxt Demo</span>
      </a>
      <div class="nav__links">
        <a href="https://koryla.com/pricing">Pricing</a>
        <a href="https://github.com/andresclua/koryla-nuxt-demo-example" target="_blank" rel="noopener" class="nav__github">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
          GitHub
        </a>
        <a href="/thank-you" class="nav__cta">Get started</a>
      </div>
    </nav>

    <nav class="tour" aria-label="Demo tour">
      <span class="tour__label">Tour</span>
      <ol class="tour__steps">
        <li v-for="(t, i) in tour" :key="t.href">
          <a :href="t.href" class="tour__step" :class="{ 'is-done': i < here }" :aria-current="i === here ? 'step' : undefined">
            <b>{{ String(i + 1).padStart(2, '0') }}</b>{{ t.label }}
          </a>
        </li>
      </ol>
      <span class="tour__go">
        <a v-if="prev" :href="prev.href" class="tour__prev">← {{ prev.label }}</a>
        <a v-if="next" :href="next.href" class="tour__next">{{ here < 0 ? 'Start the tour' : `Next: ${next.label}` }} →</a>
        <a v-else :href="tour[0].href" class="tour__prev">Start again ↺</a>
      </span>
    </nav>
    <slot />
  </div>
</template>

<script setup lang="ts">
// a variant page (/hero-b) is the same stop as its control
const tour = [
  { href: '/hero',          label: 'Layout' },
  { href: '/demo-edge',     label: 'Edge' },
  { href: '/demo-sdk',      label: 'SDK' },
  { href: '/demo-combined', label: 'Combined' },
  { href: '/thank-you',     label: 'Conversion' },
]
const route = useRoute()
const here = computed(() => tour.findIndex(t => t.href === route.path.replace(/\/$/, '').replace(/-b$/, '')))
const prev = computed(() => tour[here.value - 1])
const next = computed(() => tour[here.value + 1])
</script>
