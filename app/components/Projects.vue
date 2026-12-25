<script setup lang="ts">
const projects = [
  { name: 'actuon', url: 'https://actuon.app/', language: 'Blood', description: 'BMS 채보를 연주하는 리듬 게임 플레이어' },
  { name: 'SideALSA', url: 'https://github.com/square3ang/SideALSA', language: 'Rust', description: '작업용 오디오와 시스템 소리를 함께 듣는 리눅스 도구' },
  { name: 'Potato', url: 'https://github.com/modlist-org/Potato', language: 'C#', description: '얼불춤의 레벨 로딩 시간과 끊김을 줄이는 모드' },
]
</script>
<template>
  <main id="projects">
    <div class="heading">
      <h2>프로젝트</h2>
      <a href="https://github.com/square3ang?tab=repositories">전체 보기
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <path id="out" d="M5 19 19 5M5 5h14v14" fill="none" stroke="currentColor" stroke-width="1.8"/>
        </svg>
      </a>
    </div>
    <ul role="list">
      <li v-for="project in projects" :key="project.name">
        <a :href="project.url">
          <h3 lang="en" :aria-label="project.name">
            <span v-for="(letter, i) in project.name" :key="i" aria-hidden="true"
              :style="{ '--step': `${i / (project.name.length - 1) * 30}%` }">{{ letter }}</span>
          </h3>
          <div class="details">
            <strong lang="en">{{ project.language }}</strong>
            <p>{{ project.description }}</p>
          </div>
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><use href="#out"/></svg>
        </a>
      </li>
    </ul>
  </main>
  <footer>
    <span>© square3ang</span>
    <a class="mobile-github" href="https://github.com/square3ang">GitHub ↗</a>
    <a href="#top">맨 위로 <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22V2m-8 8 8-8 8 8" fill="none" stroke="currentColor" stroke-width="2"/></svg></a>
  </footer>
</template>
<style scoped>
main, footer { width: var(--width); margin-inline: auto; }
main { container-type: inline-size; padding-bottom: 4rem; }
.heading, footer, a { display: flex; align-items: center; gap: .5rem; }
.heading, footer { justify-content: space-between; }
h2 { font-size: clamp(1.6rem, 1rem + 1.75cqi, 2.3rem); letter-spacing: -.04em; font-weight: 800; }
.heading {
  position: sticky;
  top: var(--bar);
  z-index: 1;
  background: var(--bg);
  padding-block: clamp(1rem, 2cqi, 1.75rem);
  border-bottom: 1px solid currentColor;
}
a { min-height: 44px; }
.heading a, footer { font-weight: 650; color: var(--muted); }
ul { list-style: none; padding: 0; margin: 0; }
li { border-bottom: 1px solid var(--line); }
li a {
  display: grid;
  grid-template-columns: 53% 1fr auto;
  grid-template-areas: "name details arrow";
  min-height: 44svh;
  gap: 3%;
  padding-block: clamp(3rem, 6cqi, 6rem);
  scroll-margin-top: 7rem;
}
li:nth-child(even) a {
  grid-template-columns: 1fr 53% auto;
  grid-template-areas: "details name arrow";
  text-align: right;
}
h3 { grid-area: name; font-size: 9.6cqi; line-height: 1.2; letter-spacing: -.055em; font-weight: 800; overflow: clip; }
h3 span { display: inline-block; --delay: var(--step); }
li:nth-child(even) h3 span { --delay: calc(30% - var(--step)); }
.details { grid-area: details; font-size: clamp(1.0625rem, .8rem + .6cqi, 1.375rem); }
strong { color: var(--accent); }
p { color: var(--muted); margin-top: .5rem; text-wrap: balance; }
li svg { grid-area: arrow; width: clamp(2rem, 4cqi, 4rem); height: auto; }
footer, .heading a { font-size: .94rem; }
footer { padding-block: 1.5rem; }
@media (width > 28rem) { .mobile-github { display: none; } }
a:is(:hover,:focus-visible) { color: var(--accent); }
@container (width < 54rem) {
  li a, li:nth-child(even) a {
    grid-template-columns: 1fr auto;
    grid-template-areas: "name arrow" "details details";
    align-content: center;
    gap: 1.5rem .5rem;
  }
  h3 { font-size: 15cqi; }
}
@media (prefers-reduced-motion: no-preference) {
  .heading { transition: background-color 220ms; }
  h3, svg { transition: transform 240ms ease-out; }
  a:hover h3 { transform: translateX(.1em); }
  li:nth-child(even) a:hover h3 { transform: translateX(-.1em); }
  a:hover svg { transform: rotate(45deg); }
  @supports ((animation-timeline: view()) and (animation-range: entry)) {
    main { view-timeline: --projects; }
    .heading::after {
      content: '';
      position: absolute;
      inset: auto 0 -1px;
      height: 3px;
      background: var(--accent);
      transform-origin: left;
      /* Keep a nonzero duration: minifiers drop auto and Firefox defaults to 0s. */
      animation: progress 1ms linear both;
      animation-timeline: --projects;
      animation-range: contain;
    }
    li { view-timeline: --row block calc(var(--bar) + 6rem) 0; }
    li:not(:focus-within) h3 span {
      animation: rise 1ms ease-out backwards, scatter 1ms ease-in forwards;
      animation-timeline: --row;
      animation-range: entry var(--delay) entry calc(60% + var(--delay)),
        exit calc(14% + var(--delay)) exit calc(48% + var(--delay));
    }
    li:not(:focus-within) .details {
      animation: describe 1ms ease-out backwards, leave 1ms ease-in forwards;
      animation-timeline: --row;
      animation-range: entry 30% entry 88%, exit 30% exit 72%;
    }
    li:not(:focus-within) svg {
      animation: turn 1ms linear backwards, turn 1ms linear reverse forwards;
      animation-timeline: --row;
      animation-range: entry 10% entry 100%, exit 0% exit 55%;
    }
  }
}
@keyframes progress { from { transform: scaleX(0); } }
@keyframes leave { to { opacity: .2; transform: translateY(-2rem); } }
@keyframes scatter { to { transform: translateY(-105%) rotate(-12deg); } }
@keyframes rise { from { transform: translateY(105%) rotate(8deg); } }
@keyframes describe { from { opacity: .2; transform: translateY(2rem); } }
@keyframes turn { from { rotate: -90deg; scale: .5; } }
</style>
