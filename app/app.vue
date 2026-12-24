<script setup lang="ts">
const theme = useCookie<'dark' | 'light' | null>('theme', { maxAge: 31536000, sameSite: 'lax' })
const scheme = computed(() => theme.value === 'dark' || theme.value === 'light' ? theme.value : 'light dark')
function toggleTheme() {
  const system = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  theme.value = scheme.value !== 'light dark' && scheme.value !== system ? null : system === 'dark' ? 'light' : 'dark'
}

const title = useTemplateRef('title')
onMounted(() => {
  const word = title.value!
  const letters = Array.from(word.querySelectorAll('span'))
  // SUITE 글자마다 폭이 달라 실제 위치를 기준으로 축소 후의 간격을 맞춘다.
  const observer = new ResizeObserver(() => {
    const offsets = letters.map(letter => letter.offsetLeft)
    letters.forEach((letter, i) => {
      letter.style.setProperty('--x', `${offsets[i]}px`)
    })
  })
  observer.observe(word)
  onBeforeUnmount(() => observer.disconnect())
})

useHead({
  title: 'square3ang',
  meta: [
    { name: 'color-scheme', content: scheme },
    { name: 'description', content: 'Hi' },
  ],
  link: [
    { rel: 'icon', href: '/avatar.png' },
    { rel: 'preload', href: '/fonts/SUITE-Variable.woff2', as: 'font', type: 'font/woff2', crossorigin: 'anonymous' },
  ],
})
</script>

<template>
  <div id="top"></div>
  <header>
    <nav aria-label="주 메뉴">
      <a class="brand" href="#top" aria-label="square3ang 홈">
        <svg width="38" height="38" viewBox="0 0 38 38" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <rect x="1.5" y="1.5" width="35" height="35" rx="3"/>
          <path d="M15 9 28.5 23 9.5 28Z"/>
        </svg>
      </a>
      <a href="#projects">프로젝트</a>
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
    <div class="intro">
      <h1 ref="title" lang="en" aria-label="square3ang">
        <span v-for="(letter,i) in 'square3ang'" :key="i" :style="{ '--i': i }" aria-hidden="true"><b>{{ letter }}</b></span>
      </h1>
      <div class="summary">
        <p lang="en">Hi</p>
        <a href="#projects" aria-label="프로젝트로 이동">
          <svg width="44" height="44" viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M22 5v34m-14-14 14 14 14-14"/>
          </svg>
        </a>
      </div>
    </div>
  <Projects />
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
nav a:not(.brand):hover, h1 span:nth-child(7), button:hover { color: var(--accent); }
.intro {
  container-type: inline-size;
  --space: clamp(3.5rem, 4.5vw, 6rem);
  --dock-x: 50px;
  --dock-size: 1.5rem;
  padding-block: var(--space) clamp(5rem, 9vw, 11rem);
}
h1 {
  display: flex;
  width: max-content;
  margin-inline-start: -.045em;
  font-size: 16.9cqi;
  font-weight: 850;
  letter-spacing: -.06em;
  line-height: 1;
}
.summary { justify-content: space-between; margin-top: clamp(2.25rem, 6cqi, 6rem); }
.summary p { font-size: clamp(1.125rem, .65rem + 1.65cqi, 2.125rem); font-weight: 650; line-height: 1.4; letter-spacing: -.04em; }
.summary a { border-radius: 50%; border: 1px solid currentColor; width: clamp(3.25rem, 7cqi, 6rem); aspect-ratio: 1; justify-content: center; }
.summary svg { width: 52%; }
h1 b { display: block; font-weight: inherit; }
.summary a:hover { color: var(--bg); background: var(--accent); }
@media (max-width: 40rem) {
  :root { --bar: calc(44px + 2rem); }
  nav { padding-block: 1rem; font-size: .92rem; gap: 3vw; }
  nav a { gap: .2rem; }
  .brand svg { width: 32px; height: 32px; }
  .intro { --space: 4rem; --dock-x: 40px; --dock-size: 1.125rem; padding-bottom: 4.5rem; }
}
@media (max-width: 31rem) {
  nav a[href="#projects"] { display: none; }
  nav a[lang="en"] svg { display: none; }
  nav { gap: 2vw; }
}
@media (max-width: 23rem) {
  nav { gap: 2vw; font-size: .85rem; }
  .intro { --dock-size: .8125rem; --dock-x: 37px; }
  .brand svg { width: 28px; }
}
@keyframes rise { from { opacity: 0; transform: translateY(.32em); } }
@keyframes dock {
  to {
    transform: translate(
      calc(var(--dock-x) + .045em - var(--x, 0px) * (1 - var(--ratio))),
      calc(var(--bar) / 2 - var(--dock-size) * .56)
    ) scale(var(--ratio));
  }
}
@media (prefers-reduced-motion: no-preference) {
  html { scroll-behavior: smooth; }
  body, header { transition: background-color 220ms, color 220ms; }
  h1 b { animation: rise 600ms cubic-bezier(.2,.8,.2,1) calc(var(--i) * 40ms) backwards; transition: color 180ms, translate 180ms; }
  h1 span:hover b { color: var(--accent); translate: 0 -.055em; }
  .summary { animation: rise 500ms ease-out 340ms backwards; }
  button svg, .summary svg { transition: transform 250ms; }
  button:hover svg { transform: rotate(35deg); }
  .summary a:hover svg { transform: translateY(8%); }
  @supports ((animation-timeline: scroll()) and (animation-range: 0% 100%) and (scale: calc(1px / 1px))) {
    .intro::before { content: ''; display: block; height: 16.9cqi; }
    h1 {
      position: fixed;
      top: 0;
      z-index: 3;
      pointer-events: none;
      --ratio: calc(var(--dock-size) / 16.9cqi);
      --distance: calc(var(--space) + 16.9cqi);
    }
    h1 span {
      pointer-events: auto;
      transform-origin: left top;
      transform: translateY(calc(var(--bar) + var(--space)));
      animation: dock linear both;
      animation-timeline: scroll(root);
      animation-range: calc(var(--i) * .024 * var(--distance)) calc((.784 + var(--i) * .024) * var(--distance));
    }
  }
  a { transition: color 160ms, background-color 160ms; }
}
</style>
