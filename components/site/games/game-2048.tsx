'use client'

import { useCallback, useEffect, useRef, useState, type TouchEvent } from 'react'
import { RotateCcw } from 'lucide-react'

type Board = number[][]
type Dir = 'left' | 'right' | 'up' | 'down'
const SIZE = 4

function emptyBoard(): Board {
  return Array.from({ length: SIZE }, () => Array(SIZE).fill(0))
}

function cloneBoard(board: Board): Board {
  return board.map((row) => [...row])
}

function addRandomTile(board: Board): Board {
  const empties: [number, number][] = []
  board.forEach((row, y) =>
    row.forEach((v, x) => {
      if (v === 0) empties.push([x, y])
    }),
  )
  if (empties.length === 0) return board
  const [x, y] = empties[Math.floor(Math.random() * empties.length)]
  const next = cloneBoard(board)
  next[y][x] = Math.random() < 0.9 ? 2 : 4
  return next
}

function slideRowLeft(row: number[]): { row: number[]; gained: number } {
  const filtered = row.filter((v) => v !== 0)
  const result: number[] = []
  let gained = 0
  for (let i = 0; i < filtered.length; i++) {
    if (filtered[i] === filtered[i + 1]) {
      const merged = filtered[i] * 2
      result.push(merged)
      gained += merged
      i++
    } else {
      result.push(filtered[i])
    }
  }
  while (result.length < SIZE) result.push(0)
  return { row: result, gained }
}

function rotateLeft(board: Board): Board {
  const next = emptyBoard()
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      next[SIZE - 1 - x][y] = board[y][x]
    }
  }
  return next
}

function move(board: Board, dir: Dir): { board: Board; gained: number; moved: boolean } {
  let working = cloneBoard(board)
  const rotations = dir === 'up' ? 3 : dir === 'right' ? 2 : dir === 'down' ? 1 : 0
  for (let i = 0; i < rotations; i++) working = rotateLeft(working)

  let gained = 0
  const slid = working.map((row) => {
    const r = slideRowLeft(row)
    gained += r.gained
    return r.row
  })

  let result = slid
  const inverseRotations = (4 - rotations) % 4
  for (let i = 0; i < inverseRotations; i++) result = rotateLeft(result)

  const moved = board.some((row, y) => row.some((v, x) => v !== result[y][x]))
  return { board: result, gained, moved }
}

function canMove(board: Board): boolean {
  return (['left', 'right', 'up', 'down'] as const).some((dir) => move(board, dir).moved)
}

const TILE_COLORS: Record<number, string> = {
  2: 'bg-secondary text-foreground',
  4: 'bg-secondary text-foreground',
  8: 'bg-brand/40 text-foreground',
  16: 'bg-brand/50 text-foreground',
  32: 'bg-brand/60 text-brand-foreground',
  64: 'bg-brand/70 text-brand-foreground',
  128: 'bg-brand/80 text-brand-foreground',
  256: 'bg-brand/90 text-brand-foreground',
  512: 'bg-brand text-brand-foreground',
  1024: 'bg-brand text-brand-foreground',
  2048: 'bg-brand text-brand-foreground',
}

export function Game2048() {
  const [board, setBoard] = useState<Board>(() => addRandomTile(addRandomTile(emptyBoard())))
  const [score, setScore] = useState(0)
  const [best, setBest] = useState(0)
  const [isOver, setIsOver] = useState(false)
  const [won, setWon] = useState(false)
  const touchStart = useRef<{ x: number; y: number } | null>(null)

  const applyMove = useCallback((dir: Dir) => {
    setBoard((current) => {
      const result = move(current, dir)
      if (!result.moved) return current
      const withNewTile = addRandomTile(result.board)
      setScore((s) => {
        const next = s + result.gained
        setBest((b) => Math.max(b, next))
        return next
      })
      if (withNewTile.some((row) => row.some((v) => v === 2048))) setWon(true)
      if (!canMove(withNewTile)) setIsOver(true)
      return withNewTile
    })
  }, [])

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const map: Record<string, Dir> = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down' }
      const dir = map[e.key]
      if (!dir || isOver) return
      e.preventDefault()
      applyMove(dir)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [applyMove, isOver])

  function handleTouchStart(e: TouchEvent<HTMLDivElement>) {
    const t = e.touches[0]
    touchStart.current = { x: t.clientX, y: t.clientY }
  }

  function handleTouchEnd(e: TouchEvent<HTMLDivElement>) {
    if (!touchStart.current || isOver) return
    const t = e.changedTouches[0]
    const dx = t.clientX - touchStart.current.x
    const dy = t.clientY - touchStart.current.y
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) return
    if (Math.abs(dx) > Math.abs(dy)) applyMove(dx > 0 ? 'right' : 'left')
    else applyMove(dy > 0 ? 'down' : 'up')
    touchStart.current = null
  }

  function reset() {
    setBoard(addRandomTile(addRandomTile(emptyBoard())))
    setScore(0)
    setIsOver(false)
    setWon(false)
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex w-full items-center justify-between px-1 text-xs text-muted-foreground">
        <span>Счёт: {score}</span>
        <span>{won ? '🎉 2048 собран!' : `Рекорд: ${best}`}</span>
      </div>
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative grid touch-none grid-cols-4 gap-1.5 rounded-xl border border-border bg-card/40 p-1.5"
        style={{ width: 4 * 56 + 3 * 6 + 12, height: 4 * 56 + 3 * 6 + 12 }}
      >
        {board.map((row, y) =>
          row.map((value, x) => (
            <div
              key={`${x}-${y}`}
              className={`flex h-14 w-14 items-center justify-center rounded-lg text-sm font-semibold transition-colors ${
                value === 0 ? 'bg-background/40' : TILE_COLORS[value] || 'bg-brand text-brand-foreground'
              }`}
            >
              {value !== 0 && value}
            </div>
          )),
        )}
        {isOver && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-xl bg-background/80 backdrop-blur-sm">
            <p className="px-4 text-center text-sm text-foreground">Больше ходов нет — счёт {score}</p>
            <button
              type="button"
              onClick={reset}
              className="flex items-center gap-1.5 rounded-full bg-brand px-3 py-1.5 text-xs font-medium text-brand-foreground"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              Заново
            </button>
          </div>
        )}
      </div>
      <p className="text-center text-[11px] text-muted-foreground">Свайпай или используй стрелки клавиатуры</p>
    </div>
  )
}
