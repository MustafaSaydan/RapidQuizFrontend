/**
 * "Yan hakem sensin" modu — docs/04-frontend-spec.md S18.
 *
 * Üç ofsayt sahnesi oynar, kullanıcı her birinde bayrak kaldırıp
 * kaldırmayacağına karar verir.
 *
 * Eşleme VERİDİR, açıklama metninden türetilmez. "Gol geçerli" ya da
 * "Ofsayt; endirekt serbest vuruş" gibi şıklardan ikili karar çıkarmak
 * kırılgandır: yeni bir sahne başka bir ifade kullanınca sessizce yanlış
 * cevap verir. Burada açıkça yazılır ve test kilitler.
 */
import { POSITIONS, type Position } from '@/positions'

export type Call = 'flag' | 'play'

/**
 * Sahne kimliği → yan hakemin kararı.
 *
 * `poz-11-6` bilerek YOK: doğru karar penaltıdır (faul ofsayt ihlalinden
 * önce gerçekleşir), ikili bayrak/devam sorusuna oturmaz. Listeye eklenirse
 * kullanıcıya yanlış bir ikilem sunulmuş olur.
 */
export const ASSISTANT_CALLS: Readonly<Record<string, Call>> = {
  'poz-11-1': 'play', // savunmacı topu bilerek oynadı — ihlal yok
  'poz-11-2': 'flag', // kurtarmadan dönen top — ofsayt
  'poz-11-3': 'flag', // direkten dönen top — ofsayt
  'poz-11-4': 'play', // taç atışından gelen top — ihlal yok
  'poz-11-5': 'flag', // görüş açısını kapatmak — ofsayt
  'poz-11-7': 'play', // konum pas anına göre — ofsayt değil
  'poz-11-8': 'play', // hizada olmak — ofsayt konumu değil
  'poz-11-9': 'play', // pas anında toptan geride — ofsayt konumu değil
  'poz-11-10': 'flag', // savunmacının bilinçli KURTARIŞI ofsaytı silmez
  'poz-11-11': 'flag', // rakipten sekme bilinçli oynama değil
  'poz-11-12': 'play', // ofsayt konumunda ama oyuna karışmıyor
  'poz-11-13': 'flag', // konum ofsayt, topu oynayan da o
}

export const ROUND_SIZE = 3

/** Modun havuzu: eşlemesi olan sahneler, veri sırasıyla. */
export function assistantPool(all: readonly Position[] = POSITIONS): Position[] {
  return all.filter((p) => p.id in ASSISTANT_CALLS)
}

export function callFor(scene: Position): Call | undefined {
  return ASSISTANT_CALLS[scene.id]
}

/**
 * Bir turun üç sahnesi.
 *
 * **En az bir bayrak ve en az bir devam bulunur.** Üçü de aynı çıkarsa
 * kullanıcı ikinci soruda örüntüyü fark eder ve üçüncüyü izlemeden bilir;
 * mod da ölçmek istediği şeyi ölçmez. Havuz 3+3 olduğu için tek bir takas
 * yetiyor.
 */
export function pickRound(
  pool: readonly Position[] = assistantPool(),
  random: () => number = Math.random,
): Position[] {
  const shuffled = shuffle(pool, random)
  const round = shuffled.slice(0, ROUND_SIZE)
  if (round.length < ROUND_SIZE) return round

  const calls = new Set(round.map((p) => callFor(p)))
  if (calls.size > 1) return round

  // Üçü de aynı: kalanlardan farklı kararlı ilkini sonuncunun yerine koy.
  const eksik: Call = callFor(round[0]) === 'flag' ? 'play' : 'flag'
  const yedek = shuffled.slice(ROUND_SIZE).find((p) => callFor(p) === eksik)
  if (yedek) round[ROUND_SIZE - 1] = yedek
  return round
}

/** Fisher-Yates; kaynağı değiştirmez. */
function shuffle(pool: readonly Position[], random: () => number): Position[] {
  const out = [...pool]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}
