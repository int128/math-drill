import { useEffect, useMemo, useState } from 'react'
import './EnglishForest.css'

type Word = { en: string; ja: string; emoji: string }
type Mode = 'listen' | 'read' | 'build' | 'speak' | 'type'
const topics: Record<string, { label: string; words: Word[] }> = {
  animals: {
    label: '🐶 どうぶつ',
    words: [
      { en: 'dog', ja: 'いぬ', emoji: '🐶' },
      { en: 'cat', ja: 'ねこ', emoji: '🐱' },
      { en: 'rabbit', ja: 'うさぎ', emoji: '🐰' },
      { en: 'bear', ja: 'くま', emoji: '🐻' },
      { en: 'lion', ja: 'ライオン', emoji: '🦁' },
      { en: 'monkey', ja: 'さる', emoji: '🐵' },
      { en: 'elephant', ja: 'ぞう', emoji: '🐘' },
      { en: 'panda', ja: 'パンダ', emoji: '🐼' },
      { en: 'bird', ja: 'とり', emoji: '🐦' },
      { en: 'fish', ja: 'さかな', emoji: '🐟' },
    ],
  },
  food: {
    label: '🍎 たべもの',
    words: [
      { en: 'apple', ja: 'りんご', emoji: '🍎' },
      { en: 'banana', ja: 'バナナ', emoji: '🍌' },
      { en: 'strawberry', ja: 'いちご', emoji: '🍓' },
      { en: 'bread', ja: 'パン', emoji: '🍞' },
      { en: 'rice', ja: 'ごはん', emoji: '🍚' },
      { en: 'pizza', ja: 'ピザ', emoji: '🍕' },
      { en: 'ice cream', ja: 'アイスクリーム', emoji: '🍦' },
      { en: 'milk', ja: 'ぎゅうにゅう', emoji: '🥛' },
      { en: 'egg', ja: 'たまご', emoji: '🥚' },
      { en: 'cake', ja: 'ケーキ', emoji: '🍰' },
    ],
  },
  colors: {
    label: '🎨 いろ',
    words: [
      { en: 'red', ja: 'あか', emoji: '🟥' },
      { en: 'blue', ja: 'あお', emoji: '🟦' },
      { en: 'yellow', ja: 'きいろ', emoji: '🟨' },
      { en: 'green', ja: 'みどり', emoji: '🟩' },
      { en: 'black', ja: 'くろ', emoji: '⬛' },
      { en: 'white', ja: 'しろ', emoji: '⬜' },
      { en: 'orange', ja: 'オレンジ', emoji: '🟧' },
      { en: 'purple', ja: 'むらさき', emoji: '🟪' },
      { en: 'brown', ja: 'ちゃいろ', emoji: '🟫' },
    ],
  },
  sports: {
    label: '⚽ スポーツ',
    words: [
      { en: 'soccer', ja: 'サッカー', emoji: '⚽' },
      { en: 'baseball', ja: 'やきゅう', emoji: '⚾' },
      { en: 'basketball', ja: 'バスケットボール', emoji: '🏀' },
      { en: 'tennis', ja: 'テニス', emoji: '🎾' },
      { en: 'swimming', ja: 'すいえい', emoji: '🏊' },
      { en: 'volleyball', ja: 'バレーボール', emoji: '🏐' },
      { en: 'table tennis', ja: 'たっきゅう', emoji: '🏓' },
      { en: 'skiing', ja: 'スキー', emoji: '⛷️' },
    ],
  },
  school: {
    label: '✏️ がっこう',
    words: [
      { en: 'pencil', ja: 'えんぴつ', emoji: '✏️' },
      { en: 'book', ja: 'ほん', emoji: '📕' },
      { en: 'bag', ja: 'かばん', emoji: '🎒' },
      { en: 'clock', ja: 'とけい', emoji: '🕐' },
      { en: 'desk', ja: 'つくえ', emoji: '🪑' },
      { en: 'ruler', ja: 'じょうぎ', emoji: '📏' },
      { en: 'scissors', ja: 'はさみ', emoji: '✂️' },
      { en: 'computer', ja: 'コンピューター', emoji: '💻' },
    ],
  },
  weather: {
    label: '☀️ てんき',
    words: [
      { en: 'sunny', ja: 'はれ', emoji: '☀️' },
      { en: 'cloudy', ja: 'くもり', emoji: '☁️' },
      { en: 'rainy', ja: 'あめ', emoji: '🌧️' },
      { en: 'snowy', ja: 'ゆき', emoji: '❄️' },
      { en: 'windy', ja: 'かぜが つよい', emoji: '🌬️' },
      { en: 'hot', ja: 'あつい', emoji: '🥵' },
      { en: 'cold', ja: 'さむい', emoji: '🥶' },
    ],
  },
}
const sentences: Word[] = [
  { en: 'I like dogs.', ja: 'わたしは いぬが すき。', emoji: '🐶❤️' },
  { en: 'I like apples.', ja: 'わたしは りんごが すき。', emoji: '🍎❤️' },
  { en: "I don't like milk.", ja: 'わたしは ぎゅうにゅうが すきではない。', emoji: '🥛🙅' },
  { en: 'I can swim.', ja: 'わたしは およげる。', emoji: '🏊' },
  { en: "I can't ski.", ja: 'わたしは スキーが できない。', emoji: '⛷️🙅' },
  { en: 'I want a new bag.', ja: 'あたらしい かばんが ほしい。', emoji: '🎒✨' },
  { en: 'What do you want?', ja: 'なにが ほしいですか？', emoji: '🤔🎁' },
  { en: 'I play soccer.', ja: 'わたしは サッカーを する。', emoji: '⚽' },
  { en: 'It is sunny today.', ja: 'きょうは はれです。', emoji: '☀️' },
  { en: 'Where is the cat?', ja: 'ねこは どこ？', emoji: '🐱❓' },
  { en: 'The cat is on the desk.', ja: 'ねこは つくえの うえに いる。', emoji: '🐱🪑' },
  { en: 'I want to go to Italy.', ja: 'わたしは イタリアに いきたい。', emoji: '🇮🇹✈️' },
  { en: 'My birthday is in May.', ja: 'わたしの たんじょうびは 5がつ。', emoji: '🎂' },
  { en: 'What time is it?', ja: 'いま なんじ？', emoji: '🕐❓' },
  { en: 'I have a pencil.', ja: 'わたしは えんぴつを もっている。', emoji: '✏️' },
]
const shuffle = <T,>(items: T[]) => [...items].sort(() => Math.random() - 0.5)
const modes: { id: Mode; icon: string; title: string; description: string; color: string }[] = [
  { id: 'listen', icon: '👂', title: 'きいて えらぶ', description: 'えいごを きいて えを タップ', color: '#3d8bfd' },
  { id: 'read', icon: '👀', title: 'みて えらぶ', description: 'えを みて えいごを タップ', color: '#8e6cef' },
  { id: 'build', icon: '🧩', title: 'ならべかえ', description: 'ことばを ならべて ぶんを つくる', color: '#ff8a3d' },
  { id: 'speak', icon: '🎤', title: 'いってみよう', description: 'こえに だして いってみる', color: '#3bb273' },
  { id: 'type', icon: '⌨️', title: 'うってみよう', description: 'きいた たんごを 1もじずつ うつ', color: '#e0559b' },
]
type Phase = 'home' | 'quiz' | 'result'

function speak(text: string, rate = 0.85) {
  if (!('speechSynthesis' in window)) return
  window.speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'en-US'
  utterance.rate = rate
  window.speechSynthesis.speak(utterance)
}

export function EnglishForest({ onBack }: { onBack: () => void }) {
  const [phase, setPhase] = useState<Phase>('home')
  const [mode, setMode] = useState<Mode>('listen')
  const [topic, setTopic] = useState('animals')
  const [round, setRound] = useState<Word[]>([])
  const [index, setIndex] = useState(0)
  const [correct, setCorrect] = useState(0)
  const [stars, setStars] = useState(() => {
    try {
      return Number.parseInt(localStorage.getItem('eigo_stars') ?? '0', 10) || 0
    } catch {
      return 0
    }
  })
  const [answer, setAnswer] = useState<string | null>(null)
  const [picked, setPicked] = useState<string[]>([])
  const [typed, setTyped] = useState('')
  const [hintCount, setHintCount] = useState(0)
  const item = round[index]
  const wordPool = useMemo(() => topics[topic].words, [topic])
  const buildTokens = useMemo(() => (item && mode === 'build' ? shuffle(item.en.split(' ')) : []), [item, mode])
  const typeKeys = useMemo(
    () => (item && mode === 'type' ? shuffle([...new Set(item.en.toLowerCase().replaceAll(' ', '').split(''))]) : []),
    [item, mode],
  )

  useEffect(() => {
    try {
      localStorage.setItem('eigo_stars', String(stars))
    } catch {
      /* storage may be disabled */
    }
  }, [stars])
  useEffect(
    () => () => {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel()
    },
    [],
  )
  useEffect(() => {
    if (phase === 'quiz' && mode === 'listen' && item) {
      const timer = window.setTimeout(() => speak(item.en), 300)
      return () => window.clearTimeout(timer)
    }
  }, [phase, mode, item])

  const startRound = () => {
    const source = mode === 'build' ? sentences : topics[topic].words
    setRound(shuffle(source).slice(0, mode === 'speak' || mode === 'type' ? 5 : mode === 'build' ? 5 : 8))
    setIndex(0)
    setCorrect(0)
    setAnswer(null)
    setPicked([])
    setTyped('')
    setHintCount(0)
    setPhase('quiz')
  }
  const submit = (ok: boolean) => {
    if (answer !== null) return
    setAnswer(ok ? 'ok' : 'ng')
    if (ok) setCorrect((value) => value + 1)
  }
  const next = () => {
    if (index + 1 >= round.length) {
      setStars((value) => value + correct)
      setPhase('result')
    } else {
      setIndex((value) => value + 1)
      setAnswer(null)
      setPicked([])
      setTyped('')
      setHintCount(0)
    }
  }
  const home = () => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel()
    setPhase('home')
  }
  const current = item
  // Keep choice order stable during a question.
  const [choiceSet, setChoiceSet] = useState<Word[]>([])
  useEffect(() => {
    if (phase === 'quiz' && current && mode !== 'build')
      setChoiceSet(
        shuffle(
          mode === 'listen' || mode === 'read'
            ? [current, ...shuffle(wordPool.filter((w) => w.en !== current.en)).slice(0, 3)]
            : [current],
        ),
      )
  }, [phase, current, mode, wordPool])

  return (
    <div className="english-app">
      <div className="english-wrap">
        {phase === 'home' && (
          <>
            <header className="english-header">
              <h1>
                えいごの <span>もり</span> 🌳
              </h1>
              <div className="english-stars">⭐ {stars}</div>
            </header>
            <div className="english-modes-label">① なにで あそぶ？</div>
            <div className="english-modes">
              {modes.map((m) => (
                <button
                  type="button"
                  key={m.id}
                  className={`english-mode ${mode === m.id ? 'selected' : ''}`}
                  style={{ background: m.color }}
                  onClick={() => setMode(m.id)}
                >
                  <span>{m.icon}</span>
                  <strong>{m.title}</strong>
                  <small>{m.description}</small>
                </button>
              ))}
            </div>
            {mode !== 'build' && (
              <>
                <div className="english-modes-label">② テーマを えらぼう</div>
                <div className="english-topics">
                  {Object.entries(topics).map(([id, t]) => (
                    <button
                      type="button"
                      key={id}
                      className={topic === id ? 'selected' : ''}
                      onClick={() => setTopic(id)}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </>
            )}
            <button type="button" className="english-primary" onClick={startRound}>
              スタート ▶
            </button>
            <button type="button" className="english-back" onClick={onBack}>
              ← けいさんドリルへ
            </button>
          </>
        )}
        {phase === 'quiz' && current && (
          <>
            <div className="english-topbar">
              <button type="button" className="english-close" aria-label="やめる" onClick={home}>
                ✕
              </button>
              <div className="english-progress">
                <i style={{ width: `${(index / round.length) * 100}%` }} />
              </div>
              <span>
                {index + 1}/{round.length}
              </span>
            </div>
            <div className="english-prompt">
              <div className="english-prompt-label">
                {mode === 'listen'
                  ? 'きこえた ものを えらぼう'
                  : mode === 'read'
                    ? 'えいごで なんて いう？'
                    : mode === 'build'
                      ? 'えいごの ぶんを つくろう'
                      : mode === 'speak'
                        ? 'おてほんを きいて、まねして いってみよう'
                        : 'えいごで うってみよう'}
              </div>
              <div className="english-emoji">{current.emoji}</div>
              {mode !== 'listen' && (
                <>
                  <div className="english-word">{mode === 'read' ? current.ja : current.en}</div>
                  {mode !== 'read' && <div className="english-translation">{current.ja}</div>}
                </>
              )}
              <button type="button" className="english-sound" onClick={() => speak(current.en)}>
                🔊 おてほんを きく
              </button>
              {mode === 'listen' && (
                <button type="button" className="english-slow" onClick={() => speak(current.en, 0.55)}>
                  🐢 ゆっくり
                </button>
              )}
            </div>
            {(mode === 'listen' || mode === 'read') && (
              <div className="english-choices">
                {choiceSet.map((choice) => (
                  <button
                    type="button"
                    key={choice.en}
                    disabled={answer !== null}
                    className={`english-choice ${mode === 'listen' ? 'emoji-choice' : ''} ${answer && choice.en === current.en ? 'correct' : ''} ${answer === 'ng' && choice.en !== current.en ? '' : ''}`}
                    onClick={() => submit(choice.en === current.en)}
                  >
                    {mode === 'listen' ? choice.emoji : choice.en}
                  </button>
                ))}
              </div>
            )}
            {mode === 'build' && (
              <>
                <div className="english-answer">{picked.join(' ') || 'したの ことばを じゅんばんに タップ'}</div>
                <div className="english-tiles">
                  {buildTokens.map((token, i) => (
                    <button
                      type="button"
                      key={`${token}-${buildTokens.slice(0, i).filter((part) => part === token).length}`}
                      disabled={
                        answer !== null ||
                        picked.filter((x) => x === token).length >=
                          buildTokens.slice(0, i + 1).filter((x) => x === token).length
                      }
                      onClick={() => setPicked((value) => [...value, token])}
                    >
                      {token}
                    </button>
                  ))}
                </div>
                {picked.length === current.en.split(' ').length && (
                  <button
                    type="button"
                    className="english-primary"
                    disabled={answer !== null}
                    onClick={() => submit(picked.join(' ') === current.en)}
                  >
                    こたえあわせ ✔
                  </button>
                )}
              </>
            )}
            {mode === 'type' && (
              <>
                <div className="english-answer english-typed">
                  {current.en.split('').map((ch, i) => (
                    <span key={`${ch}-${current.en.slice(0, i).split(ch).length}`}>
                      {ch === ' ' ? '　' : (typed[i] ?? '＿')}
                    </span>
                  ))}
                </div>
                <div className="english-tiles english-keys">
                  {typeKeys.map((ch) => (
                    <button
                      type="button"
                      key={ch}
                      disabled={answer !== null || typed.length >= current.en.length}
                      onClick={() => setTyped((value) => value + (current.en[value.length] === ' ' ? ` ${ch}` : ch))}
                    >
                      {ch}
                    </button>
                  ))}
                  <button type="button" onClick={() => setTyped((value) => value.slice(0, -1))}>
                    ⌫
                  </button>
                </div>
                <button
                  type="button"
                  className="english-primary"
                  disabled={typed.length !== current.en.length || answer !== null}
                  onClick={() => submit(typed.toLowerCase() === current.en.toLowerCase())}
                >
                  こたえあわせ ✔
                </button>
                <button
                  type="button"
                  className="english-slow"
                  onClick={() => {
                    const target = current.en.toLowerCase()
                    const matching = [...target].findIndex((ch, i) => ch !== ' ' && typed[i] !== ch)
                    if (matching >= 0) {
                      const prefix = target.slice(0, matching + 1)
                      setTyped(prefix)
                      setHintCount((value) => value + 1)
                    }
                  }}
                >
                  💡 1もじ おしえて{hintCount > 0 ? ` (${hintCount})` : ''}
                </button>
              </>
            )}
            {mode === 'speak' && (
              <>
                <button type="button" className="english-primary" onClick={() => submit(true)}>
                  🙆 いえた！
                </button>
                <button type="button" className="english-back" onClick={() => submit(false)}>
                  ⏭ スキップ
                </button>
              </>
            )}
            {answer && (
              <div className={`english-feedback ${answer}`}>
                {answer === 'ok' ? '⭕ せいかい！' : '❌ ざんねん…'}
                <div>{current.en}</div>
                <small>{current.ja}</small>
                <button type="button" className="english-primary" onClick={next}>
                  {index + 1 >= round.length ? 'けっかを みる 🎉' : 'つぎへ ▶'}
                </button>
              </div>
            )}
          </>
        )}
        {phase === 'result' && (
          <div className="english-result">
            <div className="english-emoji">{correct === round.length ? '🏆' : '🎉'}</div>
            <h2>{correct === round.length ? 'パーフェクト！' : 'よくできました！'}</h2>
            <p>
              {round.length}もん中 {correct}もん せいかい ・ ⭐ +{correct}
            </p>
            <button type="button" className="english-primary" onClick={startRound}>
              もういちど
            </button>
            <button type="button" className="english-back" onClick={home}>
              ホームへ
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
