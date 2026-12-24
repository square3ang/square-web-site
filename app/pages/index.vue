<script setup lang="ts">
const title = useTemplateRef('title')
const ready = ref(false)
const taps = ref(0)
let redirect: ReturnType<typeof setTimeout>
function growThree() {
  if (taps.value >= 3) return
  taps.value++
  if (taps.value === 3) {
    redirect = setTimeout(() => location.assign('https://samcha.square3a.ng/'), 200)
  }
}
onBeforeUnmount(() => clearTimeout(redirect))
onMounted(() => {
  const word = title.value!
  const letters = Array.from(word.querySelectorAll('span'))
  // Start the entrance once, with the final glyph metrics.
  const startEntrance = () => { ready.value = true }
  document.fonts.load('850 1em SUITE', 'square3ang').then(startEntrance, startEntrance)
  // SUITE 글자마다 폭이 달라 실제 위치를 기준으로 축소 후의 간격을 맞춘다.
  const observer = new ResizeObserver(() => {
    const start = letters[0].offsetLeft
    const offsets = letters.map(letter => letter.offsetLeft - start)
    word.style.setProperty('--start', `${start}px`)
    letters.forEach((letter, i) => {
      letter.style.setProperty('--x', `${offsets[i]}px`)
    })
  })
  letters.forEach(letter => observer.observe(letter))
  onBeforeUnmount(() => observer.disconnect())
})
</script>

<template>
  <div>
  <div class="intro" :class="{ ready }">
    <h1 ref="title" lang="en" aria-label="square3ang" :style="{ '--taps': taps }">
      <span v-for="(letter,i) in 'square3ang'" :key="i" :style="{ '--i': i }">
        <button v-if="letter === '3'" type="button" lang="ko" :aria-label="`3, 세 번 누르면 samcha로 이동 (${taps}/3)`" @click="growThree">3</button>
        <b v-else aria-hidden="true">{{ letter }}</b>
      </span>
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
  </div>
</template>

<style>
.intro {
  container-type: inline-size;
  min-height: calc(100dvh - var(--bar));
  --space: max(1rem, 50dvh - var(--bar) - 10.3cqi);
  --dock-x: 50px;
  --dock-size: 1.5rem;
  padding-bottom: 3rem;
}
.intro h1 {
  display: flex;
  justify-content: center;
  padding-right: .04em;
  padding-top: var(--space);
  font-size: 16.9cqi;
  font-weight: 850;
  letter-spacing: -.06em;
  line-height: 1;
}
.summary { justify-content: space-between; margin-top: clamp(2.25rem, 6cqi, 6rem); }
.summary p { font-size: clamp(1.125rem, .65rem + 1.65cqi, 2.125rem); font-weight: 650; line-height: 1.4; letter-spacing: -.04em; }
.summary a { border-radius: 50%; border: 1px solid currentColor; width: clamp(3.25rem, 7cqi, 6rem); aspect-ratio: 1; justify-content: center; }
.summary svg { width: 52%; }
.intro h1 b { display: block; font-weight: inherit; --shift: calc(var(--taps) * -.05em); }
.intro h1 span:nth-child(n+8) b { --shift: calc(var(--taps) * .05em); }
.intro h1 :is(b, button) { translate: var(--shift, 0px) var(--lift, 0px); }
.intro h1 button {
  display: block;
  width: auto;
  height: auto;
  padding: 0;
  border: 0;
  border-radius: 0;
  font: inherit;
  letter-spacing: inherit;
  scale: calc(1 + var(--taps) * .16);
  touch-action: manipulation;
}
.summary a:hover { color: var(--bg); background: var(--accent); }
@media (max-width: 40rem) {
  .intro { --dock-x: 40px; --dock-size: 1.125rem; }
}
@media (max-width: 23rem) {
  .intro { --dock-size: .8125rem; --dock-x: 37px; }
}
@keyframes dock {
  from { transform: translate(0, calc(var(--bar) + var(--space))) scale(1); }
  to {
    transform: translate(
      calc(var(--dock-x) - var(--start, 0px) - var(--x, 0px) * (1 - var(--ratio))),
      calc(var(--bar) / 2 - var(--dock-size) * .56)
    ) scale(var(--ratio));
  }
}
@keyframes letter-in {
  from { opacity: 0; transform: translateY(.32em); }
  to { opacity: 1; transform: translateY(0); }
}
@media (scripting: enabled) {
  .intro:not(.ready) { animation: wait-for-font 4s step-end; }
}
@keyframes wait-for-font { from { visibility: hidden; } to { visibility: visible; } }
@media (prefers-reduced-motion: no-preference) {
  .intro.ready h1 :is(b, button) {
    animation: letter-in 600ms cubic-bezier(.32,0,.2,1) calc(100ms + var(--i) * 40ms) both;
    transition: color 180ms, translate 180ms, scale 190ms;
  }
  .intro h1 span:hover :is(b, button) { color: var(--accent); --lift: -.055em; }
  .intro.ready .summary { animation: rise 500ms ease-out 440ms backwards; }
  .summary a:hover svg { transform: translateY(8%); }
  @supports ((animation-timeline: scroll()) and (animation-range: 0% 100%) and (scale: calc(1px / 1px))) {
    .intro::before { content: ''; display: block; height: calc(var(--space) + 16.9cqi); }
    .intro h1 {
      position: fixed;
      top: 0;
      width: var(--width);
      padding-top: 0;
      z-index: 3;
      pointer-events: none;
      --ratio: calc(var(--dock-size) / 16.9cqi);
      --distance: calc(var(--space) + 16.9cqi);
    }
    .intro h1 span {
      pointer-events: auto;
      transform-origin: left top;
      transform: translateY(calc(var(--bar) + var(--space)));
      animation: dock 1ms linear both;
      animation-timeline: scroll(root);
      animation-range: calc(1px + var(--i) * .024 * var(--distance)) calc((.784 + var(--i) * .024) * var(--distance));
    }
  }
}
</style>
