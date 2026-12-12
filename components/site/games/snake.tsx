'use client'

import { useCallback, useEffect, useRef, useState, type TouchEvent } from 'react'
import { RotateCcw } from 'lucide-react'

const GRID = 15
const CELL = 16
const SIZE = GRID * CELL

type Point = { x: number; y: number }
type Dir = { x: number; y: number }

const DIRS: Record<string, Dir> = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
}

function randomCell(exclude: Point[]): Point {
  let cell: Point
  do {
    cell = { x: Math.floor(Math.random() * GRID), y: Math.floor(Math.random() * GRID) }
  } while (exclude.some((p) => p.x === cell.x && p.y === cell.y))
  return cell
}

export function Snake() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const snakeRef = useRef<Point[]>([{ x: 7, y: 7 }])
  const dirRef = useRef<Dir>({ x: 1, y: 0 })
  const nextDirRef = useRef<Dir>({ x: 1, y: 0 })
  const foodRef = useRef<Point>(randomCell([{ x: 7, y: 7 }]))
  const touchStart = useRef<{ x: number; y: number } | null>(null)

  const [score, setScore] = useState(0)
  const [best, setBest] = useState(0)
  const [isOver, setIsOver] = useState(false)
  const [isRunning, setIsRunning] = useState(false)

  const draw = useCallback(() => {
    const ctx = canvasRef.current?.getContext('2d')
    if (!ctx) return
    ctx.clearRect(0, 0, SIZE, SIZE)
    ctx.fillStyle = 'rgba(148,163,184,0.08)'
    ctx.fillRect(0, 0, SIZE, SIZE)

    const food = foodRef.current
    ctx.fillStyle = '#ef4444'
    ctx.beginPath()
    ctx.arc(food.x * CELL + CELL / 2, food.y * CELL + CELL / 2, CELL / 2.6, 0, Math.PI * 2)
    ctx.fill()

    snakeRef.current.forEach((seg, i) => {
      ctx.fillStyle = i === 0 ? '#38bdf8' : 'rgba(56,189,248,0.65)'
      ctx.beginPath()
      ctx.roundRect(seg.x * CELL + 1, seg.y * CELL + 1, CELL - 2, CELL - 2, 4)
      ctx.fill()
    })
  }, [])

  const resetGame = useCallback(() => {
    snakeRef.current = [{ x: 7, y: 7 }]
    dirRef.current = { x: 1, y: 0 }
    nextDirRef.current = { x: 1, y: 0 }
    foodRef.current = randomCell(snakeRef.current)
    setScore(0)
    setIsOver(false)
    setIsRunning(true)
    draw()
  }, [draw])

  useEffect(() => {
    draw()
  }, [draw])

  useEffect(() => {
    if (!isRunning) return
    const interval = setInterval(() => {
      dirRef.current = nextDirRef.current
      const head = snakeRef.current[0]
      const newHead = { x: head.x + dirRef.current.x, y: head.y + dirRef.current.y }

      const hitsWall = newHead.x < 0 || newHead.y < 0 || newHead.x >= GRID || newHead.y >= GRID
      const hitsSelf = snakeRef.current.some((s) => s.x === newHead.x && s.y === newHead.y)

      if (hitsWall || hitsSelf) {
        setIsRunning(false)
        setIsOver(true)
        setBest((b) => Math.max(b, score))
        return
      }

      const ateFood = newHead.x === foodRef.current.x && newHead.y === foodRef.current.y
      const nextSnake = [newHead, ...snakeRef.current]
      if (ateFood) {
        setScore((s) => s + 1)
        foodRef.current = randomCell(nextSnake)
      } else {
        nextSnake.pop()
      }
      snakeRef.current = nextSnake
      draw()
    }, 130)
    return () => clearInterval(interval)
  }, [isRunning, draw, score])

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const dir = DIRS[e.key]
      if (!dir) return
      e.preventDefault()
      const current = dirRef.current
      if (dir.x === -current.x && dir.y === -current.y) return
      nextDirRef.current = dir
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  function handleTouchStart(e: TouchEvent<HTMLCanvasElement>) {
    const t = e.touches[0]
    touchStart.current = { x: t.clientX, y: t.clientY }
  }

  function handleTouchEnd(e: TouchEvent<HTMLCanvasElement>) {
    if (!touchStart.current) return
    const t = e.changedTouches[0]
    const dx = t.clientX - touchStart.current.x
    const dy = t.clientY - touchStart.current.y
    const current = dirRef.current
    const dir: Dir =
      Math.abs(dx) > Math.abs(dy) ? { x: dx > 0 ? 1 : -1, y: 0 } : { x: 0, y: dy > 0 ? 1 : -1 }
    if (!(dir.x === -current.x && dir.y === -current.y)) {
      nextDirRef.current = dir
    }
    touchStart.current = null
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex w-full items-center justify-between px-1 text-xs text-muted-foreground">
        <span>Счёт: {score}</span>
        <span>Рекорд: {best}</span>
      </div>
      <div className="relative">
        <canvas
          ref={canvasRef}
          width={SIZE}
          height={SIZE}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="touch-none rounded-xl border border-border bg-card/40"
        />
        {!isRunning && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-xl bg-background/70 backdrop-blur-sm">
            <p className="px-4 text-center text-sm text-foreground">
              {isOver ? `Игра окончена — счёт ${score}` : 'Свайпай или используй стрелки'}
            </p>
            <button
              type="button"
              onClick={resetGame}
              className="flex items-center gap-1.5 rounded-full bg-brand px-3 py-1.5 text-xs font-medium text-brand-foreground"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              {isOver ? 'Сыграть снова' : 'Начать'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
