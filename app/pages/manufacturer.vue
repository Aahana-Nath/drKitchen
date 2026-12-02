<script setup lang="ts">
import { manufacturer as m } from "~/data/manufacturer"

useHead({
  title: "Manufacturer Details | DrKitchen",
  link: [{ rel: "canonical", href: "https://www.drkitchen.com/manufacturer" }],
  meta: [
    { name: "description", content: "Manufacturer, licence and contact details for DrKitchen spices." },
    { property: "og:title", content: "Manufacturer Details | DrKitchen" },
    { property: "og:url", content: "https://www.drkitchen.com/manufacturer" },
  ],
})

const route = useRoute()
const { $mixpanel } = useNuxtApp()

onMounted(() => {
  $mixpanel?.track("Manufacturer Page Viewed", {
    source: route.query.utm_source ?? route.query.src ?? "direct",
    batch: route.query.batch ?? null,
  })
})
</script>

<template>
  <div class="mfr-page">
    <TheNavbar />

    <!-- Hero -->
    <section class="mfr-hero">
      <img src="/spices/turmeric_bowl.webp" alt="" aria-hidden="true" class="mfr-spice mfr-turmeric" />
      <img src="/illustrations/spices/bay-leaf.svg" alt="" aria-hidden="true" class="mfr-spice mfr-bayleaf" />
      <img src="/spices/redchili.webp" alt="" aria-hidden="true" class="mfr-spice mfr-chilli" />
      <img src="/spices/black-pepper.webp" alt="" aria-hidden="true" class="mfr-spice mfr-pepper" />

      <div class="mfr-hero-inner relative z-10 max-w-3xl mx-auto px-4 text-center">
        <div class="mfr-ornament" aria-hidden="true">
          <span></span>
          <i class="fas fa-spa"></i>
          <span></span>
        </div>
        <p class="mfr-eyebrow">Know your spice</p>
        <h1 class="mfr-title">Manufacturer Details</h1>
        <p class="mfr-sub">Everything about who makes your {{ m.brand }} spices, where they are made, and how to reach us.</p>
      </div>

      <svg class="mfr-wave" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 40 C 240 90 480 0 720 30 C 960 60 1200 90 1440 20 L1440 80 L0 80 Z" fill="#FDF3E3" />
        <path d="M0 40 C 240 90 480 0 720 30 C 960 60 1200 90 1440 20" fill="none" stroke="#D4A84B" stroke-width="3" />
      </svg>
    </section>

    <!-- Cards -->
    <section class="mfr-content max-w-4xl mx-auto px-4 sm:px-6 -mt-2">
      <div class="grid gap-3 sm:gap-4 md:grid-cols-2">
        <div class="mfr-card">
          <div class="mfr-icon"><i class="fas fa-industry"></i></div>
          <div>
            <p class="mfr-label">Marketed by</p>
            <h2 class="mfr-name">{{ m.legalName }}</h2>
            <div class="mfr-rule"></div>
            <p class="mfr-line"><span>CIN:</span> {{ m.cin }}</p>
            <p class="mfr-line"><span>FSSAI Lic. No.:</span> {{ m.fssai }}</p>
          </div>
        </div>

        <div class="mfr-card">
          <div class="mfr-icon"><i class="fas fa-box-open"></i></div>
          <div>
            <p class="mfr-label">Processed &amp; Packed by</p>
            <h2 class="mfr-name">{{ m.processedAndPackedBy.name }}</h2>
            <div class="mfr-rule"></div>
            <p v-for="line in m.processedAndPackedBy.addressLines" :key="line" class="mfr-line">{{ line }}</p>
            <p class="mfr-line"><span>GSTIN:</span> {{ m.processedAndPackedBy.gstin }}</p>
          </div>
        </div>
      </div>

      <div class="mfr-card mfr-offices">
        <img src="/patterns/mandala.svg" alt="" aria-hidden="true" class="mfr-card-mandala" />
        <div class="mfr-icon"><i class="fas fa-location-dot"></i></div>
        <div class="flex-1 relative z-10">
          <h2 class="mfr-label mfr-label-lg">Our offices</h2>
          <div class="mfr-rule mfr-rule-wide"></div>
          <div class="grid gap-3 sm:grid-cols-3 mt-2">
            <div v-for="o in m.offices" :key="o.label" class="mfr-office">
              <p class="font-semibold text-[var(--clr-dark)] text-xs">{{ o.label }}:</p>
              <p class="mfr-line !mt-1">{{ o.address }}</p>
            </div>
          </div>
        </div>
      </div>

      <div class="mt-5 sm:mt-6 flex flex-wrap justify-center gap-2 sm:gap-3">
        <NuxtLink to="/our-products" class="mfr-btn mfr-btn-solid">Explore products</NuxtLink>
        <a :href="`mailto:${m.contact.email}`" class="mfr-btn">Email us</a>
        <a :href="`tel:${m.contact.phone.replace(/\s/g, '')}`" class="mfr-btn">Call {{ m.contact.phone }}</a>
        <a :href="m.contact.whatsapp" target="_blank" rel="noopener noreferrer" class="mfr-btn">WhatsApp</a>
      </div>
    </section>

    <TheFooter />
  </div>
</template>

<style scoped>
.mfr-page { background: #FDF3E3; min-height: 100vh; overflow-x: hidden; }
.mfr-hero {
  position: relative;
  background: linear-gradient(180deg, #F8E7C9 0%, #FBEFD9 60%, #FDF3E3 100%);
  overflow: hidden;
}
.mfr-content { padding-bottom: clamp(36px, 5vw, 56px); }
.mfr-offices { margin-top: clamp(12px, 1.8vw, 18px); }
.mfr-hero-inner { padding: clamp(40px, 6vw, 72px) 16px clamp(36px, 5vw, 56px); }
.mfr-spice { position: absolute; pointer-events: none; user-select: none; height: auto; z-index: 1; }
.mfr-turmeric { width: clamp(150px, 28vw, 380px); left: -4%; bottom: 8%; }
.mfr-bayleaf { width: clamp(50px, 7vw, 100px); left: 24%; top: 12%; opacity: 0.85; transform: rotate(-12deg); }
.mfr-chilli { width: clamp(130px, 24vw, 340px); right: -3%; bottom: 6%; transform: rotate(-8deg); }
.mfr-pepper { width: clamp(70px, 10vw, 140px); right: 3%; top: 10%; opacity: 0.9; }

.mfr-ornament { display: flex; align-items: center; justify-content: center; gap: 12px; color: #B58A3A; margin-bottom: 8px; }
.mfr-ornament span { height: 1px; width: clamp(60px, 14vw, 140px); background: linear-gradient(90deg, transparent, #B58A3A); }
.mfr-ornament span:last-child { background: linear-gradient(270deg, transparent, #B58A3A); }

.mfr-eyebrow { font-weight: 700; letter-spacing: 0.25em; text-transform: uppercase; font-size: 12px; color: #B58A3A; margin-bottom: 6px; }
.mfr-title { font-family: var(--font-display, 'Cormorant Garamond', serif); font-weight: 700; color: #6B1F14; font-size: clamp(2rem, 5vw, 3.25rem); line-height: 1.1; margin-bottom: 10px; }
.mfr-sub { color: var(--clr-dark); font-size: clamp(0.85rem, 1.6vw, 1rem); max-width: 40rem; margin-inline: auto; line-height: 1.6; }

.mfr-wave { position: absolute; left: 0; right: 0; bottom: -1px; width: 100%; height: clamp(40px, 6vw, 80px); z-index: 2; }

.mfr-card {
  position: relative;
  display: flex; align-items: center; gap: clamp(14px, 3vw, 28px);
  background: #FFF8EC;
  border: 1px solid rgba(181, 138, 58, 0.3);
  border-radius: 20px;
  padding: clamp(12px, 2vw, 18px) clamp(14px, 2.4vw, 22px);
  border-radius: 16px;
  overflow: hidden;
}
.mfr-icon {
  flex: none; width: clamp(40px, 5.5vw, 56px); height: clamp(40px, 5.5vw, 56px);
  border-radius: 9999px; background: #FBE6C4; color: #8C4A2A;
  display: grid; place-items: center; font-size: clamp(16px, 2.2vw, 22px);
}
.mfr-label { font-family: var(--font-display, serif); font-weight: 700; color: #6B1F14; font-size: clamp(0.9rem, 1.5vw, 1.05rem); }
.mfr-label-lg { font-size: clamp(1rem, 1.8vw, 1.2rem); }
.mfr-name { font-family: var(--font-display, serif); font-weight: 700; color: var(--clr-dark); font-size: clamp(1rem, 1.8vw, 1.2rem); margin-top: 1px; }
.mfr-rule { width: 44px; height: 2px; background: #D4A84B; margin: 6px 0 8px; }
.mfr-rule-wide { width: 100%; background: rgba(181, 138, 58, 0.35); height: 1px; margin: 6px 0 0; }
.mfr-line { font-size: clamp(0.72rem, 1.2vw, 0.8rem); color: var(--clr-dark); line-height: 1.55; margin-top: 1px; }
.mfr-line span { font-weight: 700; }

.mfr-office { padding-left: 14px; border-left: 2px solid rgba(181, 138, 58, 0.6); }
.mfr-card-mandala { position: absolute; right: -60px; top: 50%; width: 260px; transform: translateY(-50%); opacity: 0.15; pointer-events: none; }

.mfr-btn {
  padding: 9px 18px; border-radius: 10px; border: 1px solid #B58A3A; color: #6B1F14;
  font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; background: transparent;
}
.mfr-btn-solid { background: #6B1F14; border-color: #6B1F14; color: #fff; }

@media (max-width: 640px) {
  .mfr-card { align-items: flex-start; }
  .mfr-content { padding-top: 16px; }
  .mfr-hero-inner { padding-bottom: 150px; }
  .mfr-turmeric { width: 130px; left: -2%; bottom: 14px; }
  .mfr-chilli { width: 120px; right: -2%; bottom: 10px; }
  .mfr-bayleaf, .mfr-pepper { display: none; }
}
</style>
