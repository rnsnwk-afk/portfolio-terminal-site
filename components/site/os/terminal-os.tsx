'use client'

import { useEffect, useRef, useState } from 'react'
import { useIsDesktop } from '@/lib/use-is-desktop'
import { APPS, APP_ALIASES, type AppId } from '@/components/site/os/app-registry'
import { WindowFrame } from '@/components/site/os/window-frame'
import { AsciiBlock } from '@/components/site/os/ascii-block'

type Line =
  | { kind: 'boot' | 'in' | 'out' | 'error'; id: number; text: string }
  | { kind: 'window'; id: number; appId: AppId }
  | { kind: 'photo'; id: number }

type OpenWindow = { id: number; appId: AppId; x: number; y: number; z: number }
type HistoryMsg = { role: 'user' | 'model'; text: string }

const BOOT_LINES = ['$ whoami', '> apfs.exe', '$ status --check', '> online, принимаю заказы']

const HELP_TEXT = [
  'команды:',
  '  help              — этот список',
  '  ls                — какие есть разделы',
  '  open <раздел>     — открыть раздел (profile, shop, games, info)',
  '  close <раздел>    — закрыть окно',
  '  neofetch          — фото + краткая инфа о сайте',
  '  links             — мои ссылки',
  '  clear             — очистить экран',
  '  свободный текст   — задать вопрос',
].join('\n')

const LS_TEXT = 'profile.app   shop.app   games.app   info.app'

const LINKS_TEXT = 'telegram @cunemu · github.com/cunemu · tiktok @cunemu · discord cunemu'

const PHOTO_ART = `⠂⣠⠏⡞⢠⡏⡜⠀⠀⡾⠀⠀⠀⠀⠀⠀⠀⠀⠀⠈⣰⠇⡇⠀⢡⠀⠀⠈⠀⠀⠀⠀⠀⠀⢹⡄⠈⠀⠀⠀⠀⠘⣆⠀⠰⡄⢹⣬⡳⡘
⠞⢹⢰⠁⣸⢰⠁⠀⣸⠁⡀⠀⢸⠂⠀⠀⠀⢠⠂⣾⠏⠀⠁⠀⠈⡄⠀⠀⠀⠀⠀⠀⠀⠀⠀⢳⡀⠀⠢⠀⠀⠀⠘⣆⠀⠀⠀⠹⣿⣯
⠀⢸⡆⠀⡇⡾⠀⠀⡟⠀⠃⠀⣾⠀⠀⠀⠀⠂⢠⠂⠀⠀⡇⠄⠀⢣⠀⠀⠀⡄⢠⠀⠀⢳⡀⠀⢳⡀⠀⠀⠀⠀⠀⠘⡆⠈⣆⠀⢹⣻
⠀⢸⡇⢸⢡⡇⠀⢸⠇⠀⢶⠀⣻⠀⠀⠀⠀⠠⠁⠀⠀⠀⡇⠂⠀⠘⡆⠀⠀⢿⠀⣧⠀⠀⠙⣆⠀⠳⡄⠀⠀⠠⠀⠀⠈⠀⠘⣆⠀⢳
⠀⡎⠗⣼⢸⠀⠀⡾⠀⠀⠘⡆⠏⠀⠀⠀⠀⠀⠀⠀⠀⠀⠁⠀⠀⠀⠹⡀⠀⢸⡄⢸⣷⡀⢄⠸⣧⡀⢹⣄⠀⠀⠑⡄⠀⠀⠀⠹⣧⠀
⢰⠁⣿⣿⢸⠀⠀⡇⠐⠀⠀⢹⡆⠀⣤⣮⣤⣤⣤⣄⣀⠀⠀⠀⠀⠀⠀⢣⢠⡈⢇⠘⣿⢻⣌⢣⠹⣿⣆⢻⡆⠀⠀⠳⣄⠀⠀⠀⢹⣆
⢸⠀⣿⣏⠸⠀⠀⡇⠀⠀⠀⠸⠉⠀⢹⣿⣿⣿⣿⣿⡟⢷⠄⢣⠀⠀⠀⠀⢣⢷⣼⡄⠘⣇⢻⣧⣧⠹⣯⢧⣿⡆⡀⠸⡘⡆⠀⠀⠀⢿
⠘⡇⢿⡟⠀⡆⠀⠀⠀⡆⠀⠀⠀⠀⠀⢻⣿⣿⣿⡟⠀⠀⠀⠈⢧⠀⠀⠀⠀⠀⢻⢧⣀⣘⣧⡹⣿⣷⡹⣇⠹⣿⣶⡄⢱⡸⡄⠀⠀⡌
⠀⢃⡌⣇⠀⡗⡆⠠⠀⢇⠀⠀⠀⠀⠀⠈⠛⠛⠉⠀⠀⠀⠀⠀⠈⠀⠀⠀⠀⠀⠘⢿⣿⣿⣿⣿⣿⡿⣿⣿⣆⠈⢿⡞⣆⢳⢹⡄⠀⢧
⠀⠸⡆⢻⢀⡇⣧⠀⡇⣼⡀⠀⠰⠀⠀⠐⡄⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣼⣿⣿⣿⠟⢙⠿⠎⢻⡿⣷⣦⣻⡜⡎⣿⣿⡄⠘
⠀⠀⠃⠈⢾⡇⢸⡄⢸⢻⡇⠀⠸⠀⠀⠀⠈⠂⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠘⠿⠛⠁⠀⠀⠀⢀⢿⠙⢮⣻⣿⢿⣿⡜⣿⣿⡀
⠀⠀⠀⠀⣞⠀⠀⣷⠈⣾⣿⠀⡄⡇⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠐⠀⣿⠄⠀⢻⣘⠿⣿⣷⠸⡇⢳
⠀⠀⠀⠀⡿⠀⠀⢹⡄⣾⡿⡆⢃⣻⡄⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠨⣤⣂⣿⢆⠀⠀⢻⠀⢿⣿⣧⣷⡀
⠀⠀⠀⠀⡇⠀⠀⠈⣷⣟⢷⢣⠸⣾⡈⠠⠀⠀⠀⠀⠀⠀⠀⠂⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠘⠉⠏⡟⠀⢣⠀⢸⠀⢸⡏⢿⣿⡇
⠀⠀⠀⠠⠁⠀⠀⠀⠹⡟⡜⡎⣆⢻⣇⠀⠀⠀⢀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⡠⠰⣏⠀⠰⠐⡘⢞⢡⠈⠀⠃⡼⢀⡎⠀⠘⣿⡇
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠻⣿⡐⣼⣎⡟⠈⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⣄⠀⠀⢠⠀⡄⠈⢳⡀⢣⢡⠈⢾⡆⠀⠀⡇⡼⠀⠀⠀⠸⡇
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠙⢧⠘⣿⣿⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠈⠸⡄⣦⠀⠓⢶⡀⠀⠙⢦⣧⠀⠀⠑⠀⣸⠟⠱⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠈⠟⠇⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠹⣿⠀⠀⠀⠛⠀⠀⠀⠈⠂⠀⠀⠀⠋⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⡀⠀⠘⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣀⣀⡀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⣀⣠⣤⣶⣶⣿⣿⣿⣿⣿⣿⣿⣿
⠀⣀⣤⣤⡤⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⣀⣤⣤⣶⣷⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿
⣿⣿⣿⣿⣿⣿⣿⣶⣦⣤⣤⣀⣀⠀⠀⠀⠀⠀⠀⠀⠀⢀⣀⣀⣀⣤⣴⣶⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿
⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣷⣶⣿⣿⣿⣿⣿⣿⣿⣿⠿⠟⠋⠁⠀⠈⢿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿
⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⡏⠉⠛⠛⠻⠿⢿⣿⣿⣿⣿⠿⠛⠉⠀⠀⠀⠀⠀⠀⠀⠀⠙⢿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿
⣿⣿⣿⣿⣿⣿⣿⣿⣿⡟⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠙⢿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿`

const PHOTO_INFO = [
  'apfs.exe v1',
  '------------------',
  'магазин · игры · инфо',
  'ассистент: NULL — свой ИИ,',
  'отвечает прямо в терминале',
  '',
  'нужен такой же сайт?',
  '→ напиши @cunemu',
].join('\n')

const SHORTCUTS: { label: string; cmd: string }[] = [
  { label: 'shop', cmd: 'open shop' },
  { label: 'games', cmd: 'open games' },
  { label: 'info', cmd: 'open info' },
  { label: 'about', cmd: 'open profile' },
  { label: 'фото', cmd: 'neofetch' },
  { label: 'help', cmd: 'help' },
]

let idCounter = 0
function nextId() {
  idCounter += 1
  return idCounter
}

const SPINNER_FRAMES = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏']

function useSpinner(active: boolean) {
  const [frame, setFrame] = useState(0)
  useEffect(() => {
    if (!active) return
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setFrame((f) => (f + 1) % SPINNER_FRAMES.length), 80)
    return () => clearInterval(id)
  }, [active])
  return SPINNER_FRAMES[frame]
}

export function TerminalOS() {
  const isDesktop = useIsDesktop()
  const [lines, setLines] = useState<Line[]>([])
  const [windows, setWindows] = useState<OpenWindow[]>([])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [bootDone, setBootDone] = useState(false)
  const spinnerChar = useSpinner(busy)
  const historyRef = useRef<HistoryMsg[]>([])
  const zRef = useRef(1)
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    let cancelled = false
    setLines((prev) => [...prev, { kind: 'photo', id: nextId() }])
    BOOT_LINES.forEach((line, i) => {
      setTimeout(() => {
        if (cancelled) return
        setLines((prev) => [...prev, { kind: 'boot', id: nextId(), text: line }])
        if (i === BOOT_LINES.length - 1) setBootDone(true)
      }, i * 260)
    })
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight })
  }, [lines])

  function print(text: string, kind: 'out' | 'error' = 'out') {
    setLines((prev) => [...prev, { kind, id: nextId(), text }])
  }

  function openApp(appId: AppId) {
    if (isDesktop) {
      setWindows((prev) => {
        const existing = prev.find((w) => w.appId === appId)
        zRef.current += 1
        if (existing) return prev.map((w) => (w.id === existing.id ? { ...w, z: zRef.current } : w))
        const offset = prev.length * 28
        return [...prev, { id: nextId(), appId, x: 40 + offset, y: 30 + offset, z: zRef.current }]
      })
      print(`открыл ${APPS[appId].title}`)
    } else {
      setLines((prev) => [...prev, { kind: 'window', id: nextId(), appId }])
    }
  }

  function closeApp(appId: AppId) {
    setWindows((prev) => prev.filter((w) => w.appId !== appId))
  }

  function closeWindowById(id: number) {
    setWindows((prev) => prev.filter((w) => w.id !== id))
  }

  function moveWindow(id: number, dx: number, dy: number) {
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, x: w.x + dx, y: w.y + dy } : w)))
  }

  function focusWindow(id: number) {
    zRef.current += 1
    const z = zRef.current
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, z } : w)))
  }

  async function runCommand(raw: string) {
    const trimmed = raw.trim()
    if (!trimmed) return
    setLines((prev) => [...prev, { kind: 'in', id: nextId(), text: trimmed }])

    const parts = trimmed.toLowerCase().split(/\s+/)
    const first = parts[0]

    if (first === 'clear') {
      setLines([])
      return
    }
    if (first === 'help') return print(HELP_TEXT)
    if (first === 'ls') return print(LS_TEXT)
    if (first === 'links') return print(LINKS_TEXT)
    if (first === 'neofetch') {
      setLines((prev) => [...prev, { kind: 'photo', id: nextId() }])
      return
    }
    if (first === 'open' && parts[1] && APP_ALIASES[parts[1]]) return openApp(APP_ALIASES[parts[1]])
    if (first === 'close' && parts[1] && APP_ALIASES[parts[1]]) {
      closeApp(APP_ALIASES[parts[1]])
      return print(`закрыл ${APPS[APP_ALIASES[parts[1]]].title}`)
    }
    if (parts.length === 1 && APP_ALIASES[first]) return openApp(APP_ALIASES[first])

    // свободный текст — реальный ИИ
    setBusy(true)
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: trimmed, history: historyRef.current }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data?.error || 'ошибка')
      historyRef.current = [
        ...historyRef.current,
        { role: 'user', text: trimmed },
        { role: 'model', text: data.text },
      ].slice(-10)
      print(data.text)
    } catch {
      print('ИИ сейчас недоступен — набери help для списка команд', 'error')
    } finally {
      setBusy(false)
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (busy || !input.trim()) return
    const value = input
    setInput('')
    runCommand(value)
  }

  const terminalPanel = (
    <div
      className={
        (isDesktop
          ? 'fixed bottom-4 left-4 z-30 flex h-[380px] w-[420px] flex-col overflow-hidden rounded-xl border border-border/70 bg-background/95 shadow-2xl backdrop-blur anim-pop anim-sheen'
          : 'flex h-dvh w-full flex-col bg-background px-3 pb-3 pt-6') + ' anim-line'
      }
    >
      <div
        ref={scrollRef}
        onClick={() => inputRef.current?.focus()}
        className="flex-1 overflow-y-auto bg-black/60 p-3 font-mono text-[12px] leading-relaxed"
      >
        {lines.map((line, index) => {
          if (line.kind === 'window') {
            const App = APPS[line.appId].Component
            return (
              <AsciiBlock key={line.id} title={APPS[line.appId].title}>
                <App />
              </AsciiBlock>
            )
          }
          if (line.kind === 'photo') {
            return (
              <div key={line.id} className="anim-line anim-stagger my-2 flex flex-col gap-2">
                <pre className="w-full overflow-x-auto whitespace-pre font-mono text-[10px] leading-[10px] text-foreground">
                  {PHOTO_ART}
                </pre>
                <pre className="whitespace-pre-wrap font-mono text-[11px] leading-relaxed text-brand">
                  {PHOTO_INFO}
                </pre>
              </div>
            )
          }
          return (
            <div
              key={line.id}
              style={{ animationDelay: `${index * 55}ms` }}
              className={
                'anim-line ' +
                (line.kind === 'boot'
                  ? 'whitespace-pre-wrap text-muted-foreground'
                  : line.kind === 'in'
                    ? 'whitespace-pre-wrap text-foreground'
                    : line.kind === 'error'
                      ? 'whitespace-pre-wrap text-destructive'
                      : 'whitespace-pre-wrap text-brand')
              }
            >
              {line.kind === 'in' ? '> ' + line.text : line.text}
            </div>
          )
        })}
        {busy && (
          <div className="anim-line anim-stagger text-muted-foreground" style={{ animationDelay: '120ms' }}>
            {spinnerChar} думаю
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="anim-sheen flex items-center gap-2 border-t border-border/60 bg-card/60 px-3 py-2">
        <span className="anim-caret font-mono text-xs text-brand">{'>'}</span>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={!bootDone || busy}
          placeholder={bootDone ? 'напиши команду или вопрос…' : 'загрузка…'}
          className="flex-1 bg-transparent font-mono text-xs text-foreground outline-none placeholder:text-muted-foreground disabled:opacity-50"
          autoComplete="off"
        />
      </form>

      <div className="anim-sheen flex flex-wrap gap-1.5 border-t border-border/60 bg-card/40 px-3 py-2">
        {SHORTCUTS.map((s, index) => (
          <button
            key={s.label}
            type="button"
            style={{ animationDelay: `${index * 45}ms` }}
            onClick={() => bootDone && !busy && runCommand(s.cmd)}
            className="anim-stagger rounded-full border border-border px-2.5 py-1 font-mono text-[10px] text-muted-foreground transition-all duration-150 hover:border-brand/50 hover:text-foreground active:scale-90"
          >
            [{s.label}]
          </button>
        ))}
      </div>
    </div>
  )

  return (
    <>
      {terminalPanel}
      {isDesktop &&
        windows.map((w) => {
          const App = APPS[w.appId].Component
          return (
            <WindowFrame
              key={w.id}
              title={APPS[w.appId].title}
              width={APPS[w.appId].width}
              x={w.x}
              y={w.y}
              z={w.z}
              onClose={() => closeWindowById(w.id)}
              onFocus={() => focusWindow(w.id)}
              onMove={(dx, dy) => moveWindow(w.id, dx, dy)}
            >
              <App />
            </WindowFrame>
          )
        })}
    </>
  )
}
