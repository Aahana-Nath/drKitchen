<template>
  <section class="bg-[#faf5ee]">

    <!-- HERO BANNER -->
    <div class="relative overflow-hidden min-h-[300px] md:min-h-[400px] flex items-center">
      <!-- Full-bleed background image -->
      <img src="https://res.cloudinary.com/dvtf1ckaf/image/upload/f_auto,q_auto,w_1600/v1783507591/4a207765-d7fd-40d0-bf39-a5829ad65f1b_tej4jc" alt="Founder's Note"
        class="absolute inset-0 w-full h-full object-cover object-center" loading="eager" fetchpriority="high" />
      <!-- Dark overlay -->
      <div class="absolute inset-0 bg-gradient-to-r from-[rgba(20,14,8,0.82)] via-[rgba(20,14,8,0.45)] to-transparent z-[1]"></div>
      <!-- Text on left -->
      <div class="relative z-[2] px-8 md:px-14 lg:px-20 py-10 w-full lg:w-1/2">
        <p class="text-[11px] font-bold tracking-widest text-[#c8a96e] uppercase mb-3">Meet Our Leaders</p>
        <h1 class="font-serif text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-4">
          The Minds<br><em class="italic text-[#e8a87c]">Behind</em><br>DrKitchen
        </h1>
        <div class="w-10 h-0.5 bg-[#C73A2B] mb-4"></div>
        <p class="text-sm md:text-base text-white/75 leading-relaxed max-w-sm">
          DrKitchen proudly presents India's most advanced class of spices — where natural oils are preserved, aroma remains untouched, and authenticity is non-negotiable. This is not seasoning. This is science with soul.
        </p>
      </div>
    </div>

    <!-- LEADERSHIP ROW (horizontal scroll) -->
    <div class="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-12">
      <div class="leaders-controls" aria-hidden="true">
        <button type="button" class="leaders-arrow" aria-label="Scroll leaders left" @click="scrollLeaders(-1)">
          <i class="fas fa-chevron-left"></i>
        </button>
        <button type="button" class="leaders-arrow" aria-label="Scroll leaders right" @click="scrollLeaders(1)">
          <i class="fas fa-chevron-right"></i>
        </button>
      </div>
      <div ref="scroller" class="leaders-row" tabindex="0" aria-label="Leadership team">

        <article
          v-for="(leader, index) in leaders"
          :key="leader.name"
          class="leader-card rounded-2xl overflow-hidden flex flex-col md:flex-row relative"
          :class="index === 0 ? 'leader-card--dark' : 'leader-card--light'"
        >
          <!-- Photo -->
          <div class="leader-photo shrink-0 relative">
            <img :src="leader.image" :alt="leader.name"
              class="w-full h-full object-cover object-[center_15%] md:object-top" loading="lazy" />
          </div>
          <!-- Content -->
          <div class="leader-body flex-1 flex flex-col justify-between">
            <div>
              <p class="lc-eyebrow text-[9px] font-bold tracking-widest uppercase mb-1">{{ leader.eyebrow }}</p>
              <h3 class="lc-title font-serif text-lg lg:text-xl font-black mb-1 leading-tight whitespace-pre-line">{{ leader.title }}</h3>
              <p class="lc-subtitle text-[9px] font-semibold tracking-wide uppercase mb-2">{{ leader.subtitle }}</p>
              <div class="w-7 h-0.5 bg-[#C73A2B] mb-2.5"></div>
              <p v-if="leader.tagline" class="lc-tagline font-serif italic text-sm leading-relaxed mb-2">{{ leader.tagline }}</p>
              <p v-for="para in leader.bio" :key="para" class="lc-bio text-xs leading-relaxed mb-2">{{ para }}</p>
            </div>
            <div class="mt-2">
              <p class="lc-name font-extrabold text-sm mb-0.5">{{ leader.name }}</p>
              <p class="text-[11px] text-[#C73A2B] font-semibold m-0">{{ leader.role }}</p>
            </div>
          </div>
        </article>

      </div>
    </div>

    <!-- STATS BAR -->
    <div class="bg-white border-t border-[#f0e8d8]">
      <div class="grid grid-cols-2 lg:grid-cols-4 max-w-7xl mx-auto">
        <div v-for="(stat, i) in stats" :key="stat.label"
          class="p-4 md:p-6 lg:p-7 flex items-center gap-3 lg:gap-4 justify-center border-b lg:border-b-0"
          :class="{ 'border-r border-[#f0e8d8]': i % 2 === 0 || i < stats.length - 1, 'lg:border-r': i < stats.length - 1 }">
          <div class="w-11 h-11 lg:w-[52px] lg:h-[52px] rounded-full bg-[#1c2b1a] flex items-center justify-center shrink-0">
            <i :class="stat.icon" class="text-[#c8a96e] text-base lg:text-lg"></i>
          </div>
          <div class="text-left">
            <p class="font-serif text-xl lg:text-2xl font-black text-[#C73A2B] leading-none m-0">{{ stat.value }}</p>
            <p class="text-[10px] lg:text-[11.5px] text-gray-600 mt-0.5 leading-snug whitespace-pre-line m-0">{{ stat.label }}</p>
          </div>
        </div>
      </div>
    </div>

  </section>
</template>

<script setup lang="ts">
const scroller = ref<HTMLElement | null>(null)

function scrollLeaders(direction: number) {
  const el = scroller.value
  if (!el) return
  const cards = Array.from(el.children) as HTMLElement[]
  const left = (c: HTMLElement) => c.offsetLeft - el.offsetLeft - 4
  const target = direction > 0
    ? cards.find(c => left(c) > el.scrollLeft + 8)
    : [...cards].reverse().find(c => left(c) < el.scrollLeft - 8)
  el.scrollTo({ left: target ? left(target) : (direction > 0 ? el.scrollWidth : 0), behavior: 'smooth' })
}

const leaders = [
  {
    name: 'Amar Nath',
    image: 'https://res.cloudinary.com/dvtf1ckaf/image/upload/f_auto,q_auto,w_700/WhatsApp_Image_2026-06-19_at_12.04.36_xewsrm',
    eyebrow: 'From the desk of',
    title: 'The CEO',
    subtitle: 'IIM Nagpur Alumni & Strategic Leader',
    tagline: 'Turning every meal into celebration',
    bio: [
      'At DrKitchen, we blend tradition with technology to deliver spices that are pure, flavourful and safe. With over 25 years of experience spanning HR, Marketing and Operations, Mr. Amar Nath brings a strategic perspective to organizational leadership.',
      "His dynamic vision has been pivotal in driving the company's sustained growth, having delivered strategic support to 50+ clients across diverse corporate sectors.",
    ],
    role: 'Co-Founder & CEO',
  },
  {
    name: 'Pankaj Kumar',
    image: 'https://res.cloudinary.com/dvtf1ckaf/image/upload/f_auto,q_auto,w_700/9b02d4b5-2dd2-4642-abb1-b53ac1b83b5d_cwukmg',
    eyebrow: 'From the desk of',
    title: 'Co-Founder & Head\nSales & Marketing',
    subtitle: '25+ Years in Marketing & Operations Management',
    bio: [
      "An alumnus of FORE School of Management, Mr. Pankaj Kumar specializes in strategic marketing, operational planning, process optimization, and team leadership. With a proven track record of enhancing productivity and driving sustainable business growth, he plays a key role in strengthening customer engagement and the company's long-term success.",
    ],
    role: 'Co-Founder & Head, Sales & Marketing',
  },
  {
    name: 'Vijay Kumar',
    image: 'https://res.cloudinary.com/dvtf1ckaf/image/upload/f_auto,q_auto,w_700/vijay_ahdwsd',
    eyebrow: 'From the desk of',
    title: 'Co-Founder & Head\nStrategic Operations',
    subtitle: 'Naval Veteran. Shaping Strategy. Delivering Impact.',
    bio: [
      'With over two decades of distinguished service in the Indian Navy (Aviation Arm), Mr. Vijay Kumar leads operational excellence and premium experience delivery. Holding a PGDBA in Operations Management from Symbiosis Centre for Distance Learning, he combines military precision with business acumen to drive consistency, efficiency, and elevated service standards.',
    ],
    role: 'Co-Founder & Head, Strategic Operations',
  },
  {
    name: 'Harpal Singh',
    image: 'https://res.cloudinary.com/dvtf1ckaf/image/upload/f_auto,q_auto,w_700/4ec706b6-49b0-4252-bcba-a347aca2f81e_zftmrq',
    eyebrow: 'Our Advisor',
    title: 'Chartered Accountant',
    subtitle: '25+ Years in Financial Management & Strategic Advisory',
    bio: [
      'Mr. Harpal Singh brings exceptional expertise in financial planning, risk management, regulatory compliance, and business advisory. His strategic insights and disciplined approach enable organizations to make informed financial decisions, ensuring robust financial governance and sustainable long-term stability for DrKitchen.',
    ],
    role: 'Chartered Accountant',
  },
]

const stats = [
  { value: '25+',  label: 'Years of Expertise\nin Spices Industry', icon: 'fas fa-seedling' },
  { value: '5',    label: 'Visionary Leaders\nDriving Excellence',  icon: 'fas fa-award'    },
  { value: '100+', label: 'Dedicated\nTeam Members',                icon: 'fas fa-users'    },
  { value: '1',    label: 'Promise\nPurity, Quality & Taste',       icon: 'fas fa-heart'    },
]
</script>

<style scoped>
.leaders-controls { display: flex; justify-content: flex-end; gap: 8px; margin-bottom: 12px; }
.leaders-arrow {
  width: 40px; height: 40px; border-radius: 9999px; cursor: pointer;
  border: 1px solid rgba(181, 138, 58, 0.5); background: #fff; color: #1c2b1a;
  display: grid; place-items: center; transition: background 0.2s, color 0.2s;
}
.leaders-arrow:hover { background: #1c2b1a; color: #c8a96e; }

.leaders-row {
  display: flex; align-items: stretch; gap: 20px;
  overflow-x: auto; overscroll-behavior-x: contain;
  scroll-snap-type: x proximity;
  padding: 12px 4px 20px;
  scrollbar-width: thin; scrollbar-color: #c8a96e #f0e8d8;
}
.leaders-row > .leader-card {
  flex: 0 0 auto; width: min(86vw, 500px); min-height: 340px; scroll-snap-align: start;
}
.leader-photo { width: 100%; height: 240px; }
.leader-body { padding: 20px 22px; }

.leader-card--dark {
  background: #1c2b1a;
  border: 1px solid rgba(200, 169, 110, 0.15);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.18);
}
.leader-card--dark .lc-eyebrow, .leader-card--dark .lc-tagline { color: #c8a96e; }
.leader-card--dark .lc-title, .leader-card--dark .lc-name { color: #fff; }
.leader-card--dark .lc-subtitle { color: #8aab7a; }
.leader-card--dark .lc-bio { color: #9ca3af; }

.leader-card--light {
  background: #fff;
  border: 1px solid rgba(181, 138, 58, 0.2);
  box-shadow: 0 4px 20px rgba(90, 60, 20, 0.1);
}
.leader-card--light .lc-eyebrow { color: #8b6914; }
.leader-card--light .lc-title, .leader-card--light .lc-name { color: #1a1208; }
.leader-card--light .lc-subtitle { color: #41543b; }
.leader-card--light .lc-bio { color: #4b5563; }
@media (min-width: 768px) {
  .leaders-row > .leader-card { min-height: 380px; }
  .leader-photo { width: 40%; height: auto; }
}

.leader-card {
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  cursor: pointer;
}
.leader-card:hover {
  transform: scale(1.02);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
}
</style>
