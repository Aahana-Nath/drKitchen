<script setup lang="ts">
import type { SpicePersonality } from '~/data/spiceQuiz'
import { kitchenMatchProductNames, quizWebsiteUrl } from '~/data/spiceQuiz'
import { ALL_SEARCH_PRODUCTS } from '~/composables/useProducts'
import { buildQuizResultUrl } from '~/utils/spiceQuizSharing'
import { PRODUCT_PAGES_ENABLED } from '~/utils/featureFlags'
import { captureQuizResult, downloadQuizImage } from '~/utils/spiceQuizImage'

const props = defineProps<{ personality: SpicePersonality }>()
const emit = defineEmits<{ restart: []; shared: [platform: string] }>()
const notice = ref('')
const error = ref('')
const resultElement = ref<HTMLElement | null>(null)
const exportingImage = ref(false)
const imageError = ref('')
const shareUrl = computed(() => buildQuizResultUrl(props.personality, quizWebsiteUrl))
const kitchenMatches = computed(() => (props.personality.kitchenMatch ?? []).map(spice => {
  const productName = kitchenMatchProductNames[spice.name]
  const product = productName ? ALL_SEARCH_PRODUCTS.find(item => item.name === productName) : undefined
  if (productName && !product) throw new Error(`Missing quiz match product: ${productName}`)
  return { ...spice, product }
}))
async function exportResultImage() {
  if (exportingImage.value) return
  notice.value = ''
  imageError.value = ''
  error.value = ''
  const popup = resultElement.value?.closest('dialog')
  if (!popup) {
    console.error('Cannot export the spice result: popup not found.')
    imageError.value = 'Could not find the result popup. Please close and reopen the quiz.'
    return
  }
  exportingImage.value = true
  const image = captureQuizResult(popup, props.personality.name)
  // Start the clipboard request during the click gesture, before rendering finishes.
  let clipboard: Promise<boolean>
  try {
    clipboard = window.isSecureContext && navigator.clipboard?.write && typeof ClipboardItem !== 'undefined'
      ? navigator.clipboard.write([new ClipboardItem({ 'image/png': image })]).then(() => true, cause => {
          console.warn('Could not copy the personality image to the clipboard:', cause)
          return false
        })
      : Promise.resolve(false)
  } catch (cause) {
    console.warn('Image clipboard access is unavailable:', cause)
    clipboard = Promise.resolve(false)
  }
  try {
    const blob = await image
    downloadQuizImage(blob, props.personality.id)
    const copied = await clipboard
    notice.value = copied
      ? 'Result image copied! Your PNG download has also started.'
      : 'Your PNG download has started. Image copying is unavailable or was blocked by your browser; you can share the downloaded file.'
    emit('shared', 'image_download')
    if (copied) emit('shared', 'image_copy')
  } catch (cause) {
    console.error('Could not export the personality image:', cause)
    imageError.value = 'Could not create the result image. Check your connection and try again.'
  } finally {
    exportingImage.value = false
  }
}

async function copyResultLink() {
  notice.value = ''
  error.value = ''
  imageError.value = ''
  try {
    if (!navigator.clipboard?.writeText) throw new Error('Clipboard access is unavailable in this browser.')
    await navigator.clipboard.writeText(shareUrl.value)
    notice.value = 'Link copied!'
    emit('shared', 'copy_link')
  } catch (cause) {
    console.error('Unable to copy spice quiz link:', cause)
    error.value = 'Could not copy the link automatically. Select and copy it below.'
  }
}
</script>

<template>
  <section ref="resultElement" class="quiz-result" :class="{ 'quiz-result--mascot': personality.mascot }">
    <img v-if="personality.mascot" class="result-mascot result-mascot--static"
      :src="personality.mascot.image" :alt="`${personality.name}: DrKitchen character with food and spices`"
      width="1312" height="1199" draggable="false" @contextmenu.prevent @dragstart.prevent />
    <div class="result-content">
    <p class="result-eyebrow">YOUR SPICE PERSONALITY</p>
    <img v-if="!personality.mascot" class="result-avatar" :src="personality.image" :alt="`${personality.name} spice illustration`" width="160" height="140" />
    <h2 id="spice-result-title" tabindex="-1">{{ personality.name }}</h2>
    <p class="result-category">{{ personality.category }}</p>
    <p class="result-description">{{ personality.description }}</p>
    <section v-if="personality.kitchenMatch?.length" class="result-match" aria-labelledby="kitchen-match-title">
      <h3 id="kitchen-match-title">Your DrKitchen Match</h3>
      <ul class="result-match-spices" :class="{ 'result-match-spices--four': personality.kitchenMatch.length === 4 }">
        <li v-for="spice in kitchenMatches" :key="spice.name">
          <NuxtLink v-if="spice.product && PRODUCT_PAGES_ENABLED" :to="`/products/${spice.product.slug}`" class="result-match-link" :aria-label="`Explore DrKitchen ${spice.product.name}`">
            <span class="result-match-media">
              <img class="result-match-bowl" :src="spice.image" alt="" width="80" height="64" draggable="false" @contextmenu.prevent @dragstart.prevent />
              <img class="result-match-packet" :src="spice.product.image" alt="" width="80" height="64" draggable="false" @contextmenu.prevent @dragstart.prevent />
            </span>
            <span>{{ spice.name }}</span>
          </NuxtLink>
          <template v-else>
            <img :src="spice.image" alt="" width="80" height="64" draggable="false" @contextmenu.prevent @dragstart.prevent />
            <span>{{ spice.name }}</span>
          </template>
        </li>
      </ul>
    </section>
    </div>
    <div class="result-footer">
    <div class="result-actions">
      <button type="button" class="result-primary" data-export-result :disabled="exportingImage" :aria-busy="exportingImage" @click="exportResultImage">{{ exportingImage ? 'Creating image...' : 'Copy & download image' }}</button>
      <button type="button" class="result-primary" @click="copyResultLink">Share result</button>
      <button type="button" @click="emit('restart')">Restart quiz</button>
    </div>
    <p v-if="notice" class="share-notice" role="status">{{ notice }}</p>
    <p v-if="imageError" class="share-image-error" role="alert">{{ imageError }}</p>
    <div v-if="error" class="share-error" role="alert">
      <p>{{ error }}</p>
      <textarea aria-label="Result link to copy manually" readonly :value="shareUrl" @focus="($event.target as HTMLTextAreaElement).select()"></textarea>
    </div>
    </div>
  </section>
</template>

<style scoped>
.quiz-result { text-align: center; }
.quiz-result--mascot { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr); gap: 20px; align-items: center; }
.result-mascot, .result-content, .result-footer { min-width: 0; }
.result-mascot--static { display: block; width: 100%; aspect-ratio: 1312 / 1199; height: auto; object-fit: contain; }
.quiz-result--mascot .result-footer { grid-column: 1 / -1; }
.quiz-result--mascot .result-content { text-align: left; }
.quiz-result--mascot h2 { margin-top: 12px; }
.result-eyebrow { color: var(--quiz-gold); font-size: 10px; font-weight: 700; letter-spacing: 3px; margin: 0; }
.result-avatar { display: block; width: 160px; height: 140px; object-fit: contain; margin: 8px auto 0; }
h2 { color: var(--quiz-text); font-size: clamp(2.2rem, 7vw, 3rem); line-height: 1.1; margin: 0; }
h2:focus { outline: none; }
.result-category { color: var(--clr-accent); font-weight: 700; margin: 8px 0 12px; }
.result-description { color: var(--quiz-text); font-size: 14px; line-height: 1.7; margin: 0 auto; max-width: 440px; }
.result-match { margin-top: 20px; padding: 14px; border: 1px solid #b58a3a80; border-radius: 16px; background: linear-gradient(120deg, #b58a3a1f, #203b30); }
.result-match h3 { margin: 0 0 10px; color: var(--quiz-gold); font: 600 20px/1.2 var(--font-display); }
.result-match-spices { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; margin: 0; padding: 0; list-style: none; }
.result-match-spices--four { grid-template-columns: repeat(4, minmax(0, 1fr)); }
.result-match-spices li { min-width: 0; text-align: center; color: var(--quiz-text); font-size: 12px; font-weight: 600; line-height: 1.4; }
.result-match-spices img { display: block; width: 100%; max-width: 90px; height: 64px; object-fit: contain; margin: 0 auto 6px; }
.result-match-link { display: block; color: inherit; text-decoration: none; border-radius: 8px; }
.result-match-media { display: block; position: relative; }
.result-match-spices .result-match-packet { position: absolute; inset: 0; opacity: 0; }
.result-match-bowl, .result-match-packet { transition: opacity .2s ease; }
.result-match-link:hover .result-match-bowl, .result-match-link:focus-visible .result-match-bowl { opacity: 0; }
.result-match-link:hover .result-match-packet, .result-match-link:focus-visible .result-match-packet { opacity: 1; }
.result-match-link:hover { color: var(--quiz-gold); }
@media (prefers-reduced-motion: reduce) {
  .result-match-bowl, .result-match-packet { transition: none; }
}
.result-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; }
button { border: 1px solid #b58a3a99; border-radius: 10px; padding: 11px 16px; font: 600 12px var(--font-body); background: var(--quiz-surface); color: var(--quiz-text); cursor: pointer; text-decoration: none; min-height: 44px; }
button.result-primary { background: var(--quiz-gold); border-color: var(--quiz-gold); color: #13291f; }
button:hover, a:hover { box-shadow: var(--shadow-card); }
button:focus-visible, a:focus-visible, textarea:focus-visible { outline: 3px solid var(--clr-accent); outline-offset: 3px; }
.share-notice, .share-error p { flex-basis: 100%; font-size: 12px; line-height: 1.6; margin: 8px 0 0; }
.share-notice { color: var(--quiz-gold); }
.share-error p { color: var(--clr-accent); }
.share-image-error { color: var(--clr-accent); font-size: 12px; line-height: 1.6; margin: 8px 0 0; }
button:disabled { opacity: .7; cursor: wait; }
textarea { width: 100%; min-height: 140px; padding: 10px; margin-top: 10px; border: 1px solid var(--clr-accent); border-radius: 8px; font-size: 12px; background: var(--quiz-surface); color: var(--quiz-text); }
@media (max-width: 600px) {
  .quiz-result--mascot { grid-template-columns: minmax(0, 1fr); gap: 6px; }
  .result-mascot { max-width: clamp(90px, 16dvh, 130px); margin-inline: auto; }
  .quiz-result--mascot .result-content { text-align: center; }
  .quiz-result--mascot h2 { margin-top: 4px; font-size: clamp(1.7rem, 7vw, 2.2rem); }
  .result-eyebrow { font-size: 9px; letter-spacing: 2px; }
  .result-category { margin: 4px 0 6px; font-size: 13px; }
  .result-description { font-size: 13px; line-height: 1.4; }
  .result-match { margin-top: 8px; padding: 6px; }
  .result-match h3 { font-size: 18px; margin-bottom: 4px; }
  .result-match-spices { gap: 4px; }
  .result-match-spices img { height: clamp(32px, 5.5dvh, 44px); margin-bottom: 2px; }
  .result-match-spices li { font-size: 11px; line-height: 1.2; }
  .result-actions { flex-wrap: nowrap; gap: 6px; }
  .result-actions button { min-width: 0; padding: 6px; border-radius: 8px; font-size: 10.5px; line-height: 1.2; }
}
</style>
