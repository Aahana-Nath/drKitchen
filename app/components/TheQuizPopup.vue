<script setup lang="ts">
import SpiceQuizResult from '~/components/SpiceQuizResult.vue'
import { personalities, quizQuestions } from '~/data/spiceQuiz'
import type { PersonalityId, QuizOption } from '~/data/spiceQuiz'
import { calculateQuizResult, calculateQuizScores } from '~/utils/spiceQuizScoring'

const SESSION_KEY = 'dk_quiz_seen_v2'
const { gtag } = useGtag()
const { $lenis } = useNuxtApp()
const route = useRoute()
const dialog = ref<HTMLDialogElement | null>(null)
const visible = ref(false)
const screen = ref<'intro' | 'quiz' | 'result'>('intro')
const questionIndex = ref(0)
const answers = ref<PersonalityId[]>([])
const selected = ref<PersonalityId | null>(null)
const currentQuestion = computed(() => quizQuestions[questionIndex.value]!)
const scores = computed(() => calculateQuizScores(answers.value))
const result = computed(() => screen.value === 'result' ? calculateQuizResult(answers.value) : null)
const personality = computed(() => result.value ? personalities[result.value.personalityId] : null)
const titleId = computed(() => screen.value === 'intro' ? 'qp-title' : screen.value === 'quiz' ? 'qp-question' : 'spice-result-title')
let autoOpenTimer: ReturnType<typeof setTimeout> | undefined
let answerTimer: ReturnType<typeof setTimeout> | undefined
let previousFocus: HTMLElement | null = null
let previousOverflow = ''
let resumeLenis = false

function track(event: string, parameters: Record<string, string | number> = {}) {
  gtag('event', event, parameters)
}

function cancelSelection() {
  clearTimeout(answerTimer)
  selected.value = null
}

async function focusTitle() {
  await nextTick()
  if (visible.value) dialog.value?.querySelector<HTMLElement>(`#${titleId.value}`)?.focus()
}

function open() {
  if (visible.value || !dialog.value) return
  clearTimeout(autoOpenTimer)
  previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
  previousOverflow = document.documentElement.style.overflow
  resumeLenis = Boolean($lenis && !$lenis.isStopped)
  $lenis?.stop()
  document.documentElement.style.overflow = 'hidden'
  visible.value = true
  dialog.value.showModal()
  track('spice_quiz_opened')
  void focusTitle()
}

function close() {
  if (!visible.value) return
  cancelSelection()
  visible.value = false
  dialog.value?.close()
  document.documentElement.style.overflow = previousOverflow
  if (resumeLenis) $lenis?.start()
  try {
    sessionStorage.setItem(SESSION_KEY, '1')
  } catch (cause) {
    console.warn('Could not remember that the spice quiz was dismissed:', cause)
  }
  previousFocus?.focus()
}

function startQuiz() {
  cancelSelection()
  answers.value = []
  questionIndex.value = 0
  screen.value = 'quiz'
  track('spice_quiz_started')
  void focusTitle()
}

function restart() {
  track('spice_quiz_restarted', { personality_name: personality.value?.name ?? '' })
  startQuiz()
}

function back() {
  cancelSelection()
  if (questionIndex.value === 0) screen.value = 'intro'
  else {
    questionIndex.value--
    answers.value = answers.value.slice(0, questionIndex.value)
  }
  void focusTitle()
}

function selectAnswer(option: QuizOption) {
  if (selected.value || screen.value !== 'quiz') return
  dialog.value?.querySelector<HTMLElement>('#qp-question')?.focus()
  selected.value = option.personality
  answerTimer = setTimeout(() => {
    answers.value = [...answers.value.slice(0, questionIndex.value), option.personality]
    track('spice_quiz_question_answered', {
      question_number: questionIndex.value + 1,
      answer_selected: option.label,
      personality_name: personalities[option.personality].name,
    })
    selected.value = null
    if (answers.value.length === quizQuestions.length) {
      screen.value = 'result'
      const winner = personality.value!
      const parameters = { personality_name: winner.name, score: scores.value[winner.id] }
      track('spice_quiz_completed', parameters)
      track('spice_personality_result', parameters)
    } else questionIndex.value++
    void focusTitle()
  }, 300)
}

function onBackdrop(event: MouseEvent) {
  const element = dialog.value
  if (!element || event.target !== element) return
  const bounds = element.getBoundingClientRect()
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) close()
}

function onKeydown(event: KeyboardEvent) {
  if (visible.value && event.key === 'Escape') {
    event.preventDefault()
    close()
  }
}

onMounted(() => {
  document.addEventListener('keydown', onKeydown)
  let dismissed = false
  try {
    dismissed = sessionStorage.getItem(SESSION_KEY) === '1'
  } catch (cause) {
    console.warn('Could not read the spice quiz dismissal preference:', cause)
  }
  if (route.query['spice-quiz'] === '1') open()
  else if (!dismissed) autoOpenTimer = setTimeout(open, 2500)
})

onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKeydown)
  clearTimeout(autoOpenTimer)
  clearTimeout(answerTimer)
  close()
})
</script>

<template>
  <button type="button" class="qp-launcher" aria-haspopup="dialog" @click="open">
    What's your spice personality?
  </button>
  <Teleport to="body">
    <dialog ref="dialog" class="qp-modal" :class="{ 'qp-modal--mascot': screen === 'result' && personality?.mascot }"
      :aria-labelledby="titleId" aria-modal="true" data-lenis-prevent @cancel.prevent="close" @click="onBackdrop">
      <button type="button" class="qp-close" aria-label="Close spice personality quiz" @click="close">&times;</button>
      <Transition name="qp-screen" mode="out-in" @after-enter="focusTitle">
        <section v-if="screen === 'intro'" key="intro" class="qp-body">
          <p class="qp-eyebrow">DISCOVER YOUR</p>
          <h2 id="qp-title" class="qp-headline" tabindex="-1" aria-label="Discover Your Spice Personality">Spice<br /><span>Personality</span></h2>
          <div class="qp-divider" aria-hidden="true"><span></span>&#10022;<span></span></div>
          <p class="qp-desc">Answer 4 quick questions and find your perfect spice match!</p>
          <div class="qp-info-row"><span>30 Seconds</span><span>{{ quizQuestions.length }} Questions</span><span>Your unique<br />spice personality</span></div>
          <button type="button" class="qp-cta" @click="startQuiz">START THE QUIZ <span aria-hidden="true">&rarr;</span></button>
          <p class="qp-micro">It's fun &bull; It's quick &bull; It's so you</p>
        </section>
        <section v-else-if="screen === 'quiz'" :key="questionIndex" class="qp-body qp-quiz-view">
          <ol class="qp-steps" aria-label="Quiz progress">
            <li v-for="(_, index) in quizQuestions" :key="index" class="qp-step-dot"
              :class="{ 'qp-step-dot--active': index === questionIndex, 'qp-step-dot--done': index < questionIndex }"
              :aria-current="index === questionIndex ? 'step' : undefined">{{ index + 1 }}</li>
          </ol>
          <p class="qp-eyebrow" role="status">QUESTION {{ questionIndex + 1 }} OF {{ quizQuestions.length }}</p>
          <h2 id="qp-question" class="qp-q-headline" tabindex="-1">{{ currentQuestion.question }}</h2>
          <div class="qp-options">
            <button v-for="option in currentQuestion.options" :key="option.personality" type="button" class="qp-option"
              :class="{ 'qp-option--selected': selected === option.personality }"
              :aria-pressed="selected === option.personality" :disabled="selected !== null" @click="selectAnswer(option)">
              <img :src="option.image" alt="" class="qp-option-img" width="56" height="56" />
              <span>{{ option.label }}</span>
            </button>
          </div>
          <button type="button" class="qp-back" @click="back"><span aria-hidden="true">&larr;</span> Back</button>
        </section>
        <div v-else-if="personality" key="result" class="qp-body qp-result-view">
          <SpiceQuizResult :personality="personality" @restart="restart"
            @shared="track('spice_result_shared', { personality_name: personality.name, share_platform: $event })" />
        </div>
      </Transition>
    </dialog>
  </Teleport>
</template>

<style scoped>
.qp-launcher { position: fixed; right: 20px; bottom: 20px; z-index: 80; display: flex; align-items: center; max-width: calc(100vw - 32px); padding: 8px 14px; overflow: hidden; border: 1.5px solid #E9C46A; border-radius: 20px; background: linear-gradient(135deg, #24501f 0%, #1a3a1a 60%, #12290f 100%); color: #fff; font: 700 11px var(--font-body); letter-spacing: 0.02em; box-shadow: 0 0 0 2px rgba(233, 196, 106, 0.25), 0 0 14px rgba(233, 196, 106, 0.55), 0 6px 16px rgba(0, 0, 0, 0.3); cursor: pointer; transition: transform 0.2s, box-shadow 0.2s; animation: qp-glow 2.6s ease-in-out infinite; }
.qp-launcher::after { content: ""; position: absolute; top: 0; bottom: 0; left: -60%; width: 40%; background: linear-gradient(100deg, transparent, rgba(255, 233, 160, 0.55), transparent); transform: skewX(-20deg); animation: qp-shine 3.4s ease-in-out infinite; pointer-events: none; }
.qp-launcher:hover { transform: translateY(-2px); box-shadow: 0 0 0 3px rgba(233, 196, 106, 0.4), 0 0 22px rgba(233, 196, 106, 0.8), 0 10px 22px rgba(0, 0, 0, 0.35); }
@keyframes qp-glow { 0%, 100% { box-shadow: 0 0 0 2px rgba(233, 196, 106, 0.2), 0 0 10px rgba(233, 196, 106, 0.4), 0 6px 16px rgba(0, 0, 0, 0.3); } 50% { box-shadow: 0 0 0 2px rgba(233, 196, 106, 0.35), 0 0 20px rgba(233, 196, 106, 0.75), 0 6px 16px rgba(0, 0, 0, 0.3); } }
@keyframes qp-shine { 0%, 55% { left: -60%; } 100% { left: 130%; } }
@media (prefers-reduced-motion: reduce) { .qp-launcher, .qp-launcher::after { animation: none; } }
.qp-modal { --quiz-text: #f7f1e7; --quiz-muted: #c9c5b6; --quiz-gold: #e3bd75; --quiz-surface: #203b30; --clr-accent: #f0a18d; --clr-gold: var(--quiz-gold); --clr-muted: var(--quiz-muted); --clr-dark: var(--quiz-text); color-scheme: dark; position: fixed; inset: 0; margin: auto; width: calc(100% - 32px); max-width: 654px; max-height: calc(100dvh - 32px); padding: 0; border: 1px solid #b58a3a88; border-radius: 26px; background-color: #13291f; background-image: url('/illustrations/quiz-ornament.svg'), radial-gradient(ellipse at top, #294637, #13291f 75%); background-size: 160px 160px, 100% 100%; box-shadow: 0 48px 100px #00000080; overflow-x: hidden; overflow-y: auto; overscroll-behavior: contain; color: var(--quiz-text); font-family: var(--font-body); }
.qp-modal::backdrop { background: #0e08029e; backdrop-filter: blur(5px); }
.qp-modal--mascot { max-width: 900px; }
.qp-close { position: sticky; top: 14px; float: right; z-index: 2; display: grid; place-items: center; width: 36px; height: 36px; margin: 14px 14px -50px 0; padding: 0; border: 1px solid #b58a3a88; border-radius: 50%; background: var(--quiz-surface); color: var(--quiz-text); font-size: 25px; cursor: pointer; }
.qp-body { padding: 40px 56px 32px; text-align: center; }
.qp-eyebrow { color: var(--quiz-gold); font-size: 10px; font-weight: 700; letter-spacing: 3px; margin: 0 0 10px; }
.qp-headline { color: var(--quiz-text); font-family: var(--font-display); font-size: clamp(3rem, 10vw, 4rem); line-height: .95; margin: 16px 0 0; font-weight: 600; }
.qp-headline span { color: var(--clr-accent); }
.qp-divider { display: flex; justify-content: center; align-items: center; gap: 14px; margin: 22px 0 16px; color: var(--clr-gold); }
.qp-divider span { width: 50px; height: 1px; background: var(--clr-gold); opacity: .5; }
.qp-desc { font-size: 14px; line-height: 1.7; max-width: 320px; margin: 0 auto 20px; }
.qp-info-row { display: flex; justify-content: center; align-items: center; padding: 16px 0; border-top: 1px solid #b58a3a44; border-bottom: 1px solid #b58a3a44; margin-bottom: 24px; color: var(--quiz-muted); font-size: 11px; font-weight: 600; }
.qp-info-row span { flex: 1; padding: 0 8px; }
.qp-info-row span + span { border-left: 1px solid #b58a3a44; }
.qp-cta { display: inline-flex; align-items: center; justify-content: center; gap: 18px; width: 100%; max-width: 340px; padding: 15px 20px; border: 0; border-radius: 10px; background: var(--quiz-gold); color: #13291f; font: 700 12px var(--font-body); letter-spacing: 1px; cursor: pointer; }
.qp-micro { margin: 14px 0 0; font-size: 11px; color: var(--quiz-muted); }
.qp-quiz-view { padding-top: 28px; }
.qp-steps { display: flex; justify-content: center; gap: 10px; margin: 0 0 16px; padding: 0; list-style: none; }
.qp-step-dot { display: grid; place-items: center; width: 32px; height: 32px; border: 2px solid #b58a3a66; border-radius: 50%; color: var(--quiz-muted); font-size: 13px; font-weight: 700; }
.qp-step-dot--active { background: var(--quiz-gold); border-color: var(--quiz-gold); color: #13291f; }
.qp-step-dot--done { background: #8c2d21; border-color: var(--clr-accent); color: white; }
.qp-q-headline { font-family: var(--font-display); font-size: clamp(1.5rem, 4vw, 2.2rem); font-weight: 600; color: var(--quiz-text); line-height: 1.15; margin: 0 0 20px; }
.qp-options { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
.qp-option { display: flex; align-items: center; gap: 12px; padding: 12px 14px; border: 1.5px solid #b58a3a80; border-radius: 14px; background: var(--quiz-surface); color: var(--quiz-text); font: 700 12px/1.45 var(--font-body); text-align: left; box-shadow: 0 2px 10px #00000014; cursor: pointer; transition: background .2s, border-color .2s, box-shadow .2s; }
.qp-option span { position: relative; overflow-wrap: anywhere; }
.qp-option-img { flex: 0 0 56px; width: 56px; height: 56px; object-fit: contain; transform: scale(1.6); pointer-events: none; }
.qp-option:hover:not(:disabled), .qp-option--selected { border-color: var(--clr-gold); background: #b58a3a1f; box-shadow: 0 4px 14px #3c230a26; }
.qp-option--selected { animation: qp-select .3s ease; outline: 2px solid var(--quiz-gold); outline-offset: -2px; }
.qp-option:disabled { cursor: default; opacity: 1; }
.qp-back { display: block; padding: 10px 0; margin: 14px 0 -8px; color: var(--quiz-text); background: none; border: 0; font: 600 12px var(--font-body); min-height: 44px; cursor: pointer; }
button:focus-visible { outline: 3px solid var(--clr-accent); outline-offset: 3px; }
h2:focus { outline: none; }
.qp-screen-enter-active, .qp-screen-leave-active { transition: opacity .12s, transform .12s; }
.qp-screen-enter-from { opacity: 0; transform: translateY(6px); }
.qp-screen-leave-to { opacity: 0; transform: translateY(-4px); }
@keyframes qp-select { 50% { box-shadow: 0 0 0 3px #b58a3a55; } }
@media (max-width: 600px) {
  .qp-modal { width: calc(100% - 20px); max-height: calc(100dvh - 20px); border-radius: 22px; }
  .qp-body { padding: 48px 20px 24px; }
  .qp-result-view { padding: 10px 14px 12px; }
  .qp-quiz-view { padding: 44px 16px 12px; }
  .qp-steps { margin-bottom: 10px; }
  .qp-q-headline { margin-bottom: 12px; }
  .qp-option { flex-direction: row; justify-content: flex-start; gap: 8px; padding: 10px 8px; text-align: left; font-size: 12px; }
  .qp-option-img { flex-basis: 40px; width: 40px; height: 40px; transform: scale(1.3); }
  .qp-options { gap: 10px; }
  .qp-back { margin-top: 6px; }
  .qp-launcher { right: 12px; bottom: 12px; padding: 7px 12px; font-size: 10px; }
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
}
</style>
