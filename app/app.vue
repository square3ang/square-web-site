<script setup lang="ts">
const theme = useCookie<'dark' | 'light' | null>('theme', { maxAge: 31536000, sameSite: 'lax' })
const scheme = computed(() => theme.value === 'dark' || theme.value === 'light' ? theme.value : 'light dark')
function toggleTheme() {
  const system = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  theme.value = scheme.value !== 'light dark' && scheme.value !== system ? null : system === 'dark' ? 'light' : 'dark'
}

useHead({
  title: 'square3ang',
  meta: [
    { name: 'color-scheme', content: scheme },
    { name: 'description', content: 'Hi' },
  ],
  link: [
    { rel: 'icon', href: '/favicon.svg' },
    { rel: 'preload', href: '/fonts/SUITE-Variable.woff2', as: 'font', type: 'font/woff2', crossorigin: 'anonymous' },
  ],
})
</script>

<template>
  <div id="top"></div>
  <header>
    <nav aria-label="주 메뉴">
      <a class="brand" href="/#top" aria-label="square3ang 홈">
        <svg width="38" height="38" viewBox="0 0 38 38" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <rect x="1.5" y="1.5" width="35" height="35" rx="3"/>
          <path d="M15 9 28.5 23 9.5 28Z"/>
        </svg>
      </a>
      <a href="/#projects">프로젝트</a>
      <NuxtLink to="/sns">SNS</NuxtLink>
      <a v-for="(url, label) in { 'modlist.org': 'https://modlist.org/', GitHub: 'https://github.com/square3ang' }"
        :key="url" :href="url" lang="en">{{ label }}
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
          <path d="M2 12 12 2M3 2h9v9" stroke="currentColor" stroke-width="1.6" fill="none"/>
        </svg>
      </a>
      <button aria-label="밝은 테마와 어두운 테마 전환" @click="toggleTheme">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
          <path class="moon" d="M21 13a9 9 0 0 1-10-10A9.1 9.1 0 1 0 21 13Z"/>
          <path class="sun" d="M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4"/>
        </svg>
      </button>
    </nav>
  </header>
  <NuxtPage />
</template>

<style>
@font-face {
  font-family: SUITE;
  src: url('/fonts/SUITE-Variable.woff2') format('woff2');
  font-weight: 300 900;
  font-display: swap;
}
:root {
  color-scheme: light dark;
  --bg: light-dark(#fafafe, #09090d);
  --ink: light-dark(#12111c, #f8f8fe);
  --muted: light-dark(#565563, #bab9c8);
  --accent: light-dark(#6653f4, #a399ff);
  --line: light-dark(#dfdfe9, #2c2c36);
  --width: min(90%, 90rem);
  --bar: calc(44px + 3rem);
  scroll-padding-top: var(--bar);
}
:root:has(meta[name="color-scheme"][content="dark"]) { color-scheme: dark; }
:root:has(meta[name="color-scheme"][content="light"]) { color-scheme: light; }
button { background: transparent; color: inherit; cursor: pointer; border: 1px solid var(--line); border-radius: 50%; width: 44px; height: 44px; display: grid; place-items: center; }
.sun { stroke: light-dark(transparent, currentColor); }
.moon { stroke: light-dark(currentColor, transparent); }
*, *::before, *::after { box-sizing: border-box; }
body, h1, h2, h3, p { margin: 0; }
body {
  background: var(--bg);
  color: var(--ink);
  font: 500 1rem/1.55 SUITE, sans-serif;
  word-break: keep-all;
  overflow-wrap: anywhere;
}
a { color: inherit; text-decoration: none; }
a:focus-visible { outline: 2px solid var(--accent); outline-offset: 4px; }
header { position: sticky; top: 0; z-index: 2; background: var(--bg); }
nav, .intro { width: var(--width); margin-inline: auto; }
nav, .summary { display: flex; align-items: center; }
nav { gap: clamp(1rem, 3vw, 2.5rem); padding-block: 1.5rem; font-weight: 700; }
header a, .summary a { display: inline-flex; align-items: center; gap: .4rem; min-height: 44px; }
.brand { margin-inline-end: auto; min-width: 44px; color: light-dark(#12111c, #fff); }
nav a:not(.brand):hover, .router-link-active, .intro h1 span:nth-child(7), button:hover { color: var(--accent); }
@media (max-width: 40rem) {
  :root { --bar: calc(44px + 2rem); }
  nav { padding-block: 1rem; font-size: .92rem; gap: 3vw; }
  nav a { gap: .2rem; }
  .brand svg { width: 32px; height: 32px; }
}
@media (max-width: 35rem) {
  nav a[href="/#projects"] { display: none; }
  nav a[lang="en"] svg { display: none; }
  nav { gap: 2vw; }
}
@media (max-width: 28rem) {
  nav a[href="https://github.com/square3ang"] { display: none; }
}
@media (max-width: 23rem) {
  nav { gap: 2vw; font-size: .85rem; }
  .brand svg { width: 28px; }
}
@keyframes rise { from { opacity: 0; transform: translateY(.32em); } }
@media (prefers-reduced-motion: no-preference) {
  html { scroll-behavior: smooth; }
  body, header { transition: background-color 220ms, color 220ms; }
  button svg, .summary svg { transition: transform 250ms; }
  button:hover svg { transform: rotate(35deg); }
  a { transition: color 160ms, background-color 160ms; }
}
</style>
