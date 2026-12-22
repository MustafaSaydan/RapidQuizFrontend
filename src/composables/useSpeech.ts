import { computed, onBeforeUnmount, readonly, ref } from 'vue'

import { chunkForSpeech, pickTurkishVoice } from '@/speech'

/**
 * Tarayıcının kendi sesiyle okuma (Web Speech API).
 *
 * Ses **cihazda** üretilir: sunucuya istek gitmez, ses dosyası saklanmaz,
 * bant genişliği harcanmaz. Türkçe ses bulunmayan cihazda `supported`
 * false kalır ve çağıran düğmeyi hiç göstermez — İngilizce sesle Türkçe
 * metin dinlenmez.
 *
 * Durum **modül düzeyinde** tutulur, bileşen başına değil: bilgi
 * bankasında 235 kart var, her biri kendi dinleyicisini kurarsa hem boşuna
 * 235 `voiceschanged` dinleyicisi olur hem de bir kart okunurken
 * başlatılan ikincisi, birincinin düğmesini "Durdur"da bırakırdı.
 * Aynı anda tek metin okunur; okuyan düğme kimliğiyle bilinir.
 */
const supported = ref(false)
const speakingId = ref<number | null>(null)

let voice: SpeechSynthesisVoice | null = null
let started = false
let nextId = 0

function available(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

function refreshVoice(): void {
  if (!available()) return
  voice = pickTurkishVoice(window.speechSynthesis.getVoices())
  supported.value = voice !== null
}

function ensureStarted(): void {
  if (started || !available()) return
  started = true
  refreshVoice()
  // Ses listesi ilk çağrıda boş gelebilir; tarayıcı yükleyince haber verir.
  window.speechSynthesis.addEventListener('voiceschanged', refreshVoice)
}

function stopAll(): void {
  if (!available()) return
  window.speechSynthesis.cancel()
  speakingId.value = null
}

export function useSpeech() {
  ensureStarted()
  const id = nextId++

  /** Yalnızca bu bileşen okuyorsa true. */
  const speaking = computed(() => speakingId.value === id)

  function speak(text: string): void {
    if (!supported.value) return
    stopAll()

    const parts = chunkForSpeech(text)
    if (parts.length === 0) return

    speakingId.value = id
    parts.forEach((part, index) => {
      const utterance = new SpeechSynthesisUtterance(part)
      if (voice) utterance.voice = voice
      utterance.lang = voice?.lang ?? 'tr-TR'
      utterance.rate = 0.95
      const finish = () => {
        // Arada başka bir metin başlatıldıysa onun durumuna dokunma.
        if (speakingId.value === id) speakingId.value = null
      }
      if (index === parts.length - 1) utterance.onend = finish
      utterance.onerror = finish
      window.speechSynthesis.speak(utterance)
    })
  }

  function stop(): void {
    if (speakingId.value === id) stopAll()
  }

  function toggle(text: string): void {
    if (speaking.value) stop()
    else speak(text)
  }

  // Sayfadan çıkınca ses sürmesin.
  onBeforeUnmount(stop)

  return { supported: readonly(supported), speaking, speak, stop, toggle }
}
