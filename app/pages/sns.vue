<script setup lang="ts">
useSeoMeta({ title: 'SNS · square3ang', description: 'X와 YouTube에서 @square3ang을 만나보세요.' })
const profiles = {
  X: 'https://x.com/square3ang',
  YouTube: 'https://www.youtube.com/@square3ang',
}
</script>

<template>
  <main>
    <h1>SNS<span>.</span></h1>
    <a v-for="(url, name) in profiles" :key="url" :href="url" lang="en">
      <strong>{{ name }}</strong>
      <span>@square3ang</span>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
        <path d="M5 19 19 5M5 5h14v14"/>
      </svg>
    </a>
    <NuxtLink to="/">← 홈으로</NuxtLink>
  </main>
</template>

<style scoped>
main { width: var(--width); margin: 0 auto; padding-block: clamp(3rem, 7vw, 7rem); }
h1 { font-size: clamp(5rem, 12vw, 12rem); line-height: 1; letter-spacing: -.06em; margin-bottom: .4em; }
h1 span, a:hover, a:focus-visible { color: var(--accent); }
a { display: flex; gap: 3vw; align-items: center; border-top: 1px solid var(--line); padding-block: clamp(2rem, 4vw, 5rem); }
strong { margin-right: auto; font-size: clamp(1.8rem, 6vw, 6rem); letter-spacing: -.045em; line-height: 1.1; }
a span { color: var(--muted); font-size: clamp(.9rem, 1.6vw, 1.5rem); }
svg { width: clamp(1.5rem, 4vw, 4rem); }
@media (prefers-reduced-motion: no-preference) {
  main { animation: rise 400ms ease-out; }
  svg { transition: transform 200ms; }
  a:hover svg { transform: rotate(45deg); }
}
</style>
