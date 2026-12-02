<template>
  <div class="spice-particles" aria-hidden="true">
    <div
      v-for="p in visibleParticles"
      :key="p.id"
      class="spice-particle"
      :style="p.style"
    />
  </div>
</template>

<script setup lang="ts">
// Deterministic particle positions — avoids SSR/hydration mismatch
// col: warm gold/spice palette  o: opacity at peak  dx: horizontal drift px
const PARTICLE_DATA = [
  { id: 0,  x: 6,  y: 18, w: 5,  h: 5,  r: '50%',     col: '#C8A96E', o: 0.50, dur: 14, del: 0,   dx: -20 },
  { id: 1,  x: 14, y: 55, w: 7,  h: 3,  r: '50%/40%', col: '#B58A3A', o: 0.45, dur: 18, del: -4,  dx: 24  },
  { id: 2,  x: 22, y: 30, w: 3,  h: 7,  r: '40%/50%', col: '#D4A84B', o: 0.42, dur: 16, del: -7,  dx: -16 },
  { id: 3,  x: 30, y: 72, w: 6,  h: 6,  r: '50%',     col: '#C8A96E', o: 0.48, dur: 12, del: -2,  dx: 18  },
  { id: 4,  x: 38, y: 15, w: 7,  h: 3,  r: '50%/40%', col: '#B58A3A', o: 0.40, dur: 20, del: -9,  dx: -22 },
  { id: 5,  x: 46, y: 82, w: 5,  h: 5,  r: '50%',     col: '#D4A84B', o: 0.46, dur: 15, del: -5,  dx: 16  },
  { id: 6,  x: 54, y: 25, w: 3,  h: 8,  r: '40%/50%', col: '#C8A96E', o: 0.42, dur: 17, del: -11, dx: -18 },
  { id: 7,  x: 62, y: 60, w: 7,  h: 3,  r: '50%/40%', col: '#B58A3A', o: 0.44, dur: 13, del: -3,  dx: 20  },
  { id: 8,  x: 70, y: 40, w: 5,  h: 5,  r: '50%',     col: '#C8A96E', o: 0.44, dur: 19, del: -8,  dx: -16 },
  { id: 9,  x: 78, y: 78, w: 7,  h: 3,  r: '50%/40%', col: '#D4A84B', o: 0.40, dur: 16, del: -6,  dx: 22  },
  { id: 10, x: 84, y: 22, w: 5,  h: 5,  r: '50%',     col: '#B58A3A', o: 0.48, dur: 14, del: -1,  dx: -24 },
  { id: 11, x: 90, y: 50, w: 3,  h: 8,  r: '40%/50%', col: '#C8A96E', o: 0.42, dur: 18, del: -10, dx: 18  },
  { id: 12, x: 96, y: 35, w: 7,  h: 3,  r: '50%/40%', col: '#D4A84B', o: 0.44, dur: 15, del: -4,  dx: -20 },
  { id: 13, x: 3,  y: 70, w: 5,  h: 5,  r: '50%',     col: '#B58A3A', o: 0.46, dur: 20, del: -13, dx: 14  },
]

const isReady = ref(false)
const isReducedMotion = ref(false)
const particleCount = ref(0)

onMounted(() => {
  isReducedMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const w = window.innerWidth
  particleCount.value = w < 640 ? 0 : w < 1024 ? 6 : 14
  isReady.value = true
})

const visibleParticles = computed(() => {
  if (!isReady.value || isReducedMotion.value || particleCount.value === 0) return []
  return PARTICLE_DATA.slice(0, particleCount.value).map(p => ({
    id: p.id,
    style: {
      left: `${p.x}%`,
      top: `${p.y}%`,
      width: `${p.w}px`,
      height: `${p.h}px`,
      borderRadius: p.r,
      background: p.col,
      // CSS custom properties read by @keyframes spiceDrift
      '--anim-dur': `${p.dur}s`,
      '--anim-del': `${p.del}s`,
      '--anim-dx':  `${p.dx}px`,
      '--anim-o':   String(p.o),
    },
  }))
})
</script>

<style scoped>
.spice-particles {
  position: absolute;
  inset: 0;
  /* Between bg image (z-0) and text overlay (z-2) */
  z-index: 1;
  pointer-events: none;
  overflow: hidden;
}

.spice-particle {
  position: absolute;
  /* Use individual longhand properties — avoids the 'animation' shorthand
     resetting animation-duration to 0s when overridden by CSS custom props */
  animation-name: spiceDrift;
  animation-timing-function: ease-in-out;
  animation-iteration-count: infinite;
  animation-fill-mode: both;
  animation-duration: var(--anim-dur, 15s);
  animation-delay: var(--anim-del, 0s);
  will-change: transform, opacity;
}

@keyframes spiceDrift {
  0%   { transform: translate(0px, 0px) rotate(0deg); opacity: 0; }
  10%  { opacity: var(--anim-o, 0.45); }
  50%  { transform: translate(calc(var(--anim-dx, 16px) * 0.5), -38px) rotate(20deg);
         opacity: var(--anim-o, 0.45); }
  90%  { opacity: var(--anim-o, 0.45); }
  100% { transform: translate(var(--anim-dx, 16px), -82px) rotate(42deg); opacity: 0; }
}
</style>
