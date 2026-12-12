'use client'

import { useMemo, useState } from 'react'
import { RotateCcw } from 'lucide-react'

type Cell = 'X' | 'O' | null

const LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]

function getWinner(board: Cell[]): Cell {
  for (const [a, b, c] of LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) return board[a]
  }
  return null
}

function pickComputerMove(board: Cell[]): number | null {
  const empty = board.map((c, i) => (c === null ? i : -1)).filter((i) => i !== -1)
  if (empty.length === 0) return null

  // 1. выиграть, если можем
  for (const i of empty) {
    const copy = [...board]
    copy[i] = 'O'
    if (getWinner(copy) === 'O') return i
  }
  // 2. заблокировать игрока
  for (const i of empty) {
    const copy = [...board]
    copy[i] = 'X'
    if (getWinner(copy) === 'X') return i
  }
  // 3. занять центр
  if (board[4] === null) return 4
  // 4. случайная клетка
  return empty[Math.floor(Math.random() * empty.length)]
}

export function TicTacToe() {
  const [board, setBoard] = useState<Cell[]>(Array(9).fill(null))
  const [turn, setTurn] = useState<'X' | 'O'>('X')

  const winner = useMemo(() => getWinner(board), [board])
  const isDraw = !winner && board.every((c) => c !== null)

  function reset() {
    setBoard(Array(9).fill(null))
    setTurn('X')
  }

  function handleClick(i: number) {
    if (board[i] || winner || turn !== 'X') return
    const next = [...board]
    next[i] = 'X'
    setBoard(next)
    setTurn('O')

    const alreadyOver = getWinner(next) || next.every((c) => c !== null)
    if (alreadyOver) return

    setTimeout(() => {
      setBoard((current) => {
        const move = pickComputerMove(current)
        if (move === null) return current
        const afterMove = [...current]
        afterMove[move] = 'O'
        return afterMove
      })
      setTurn('X')
    }, 400)
  }

  let status: string
  if (winner === 'X') status = 'Ты выиграл! 🎉'
  else if (winner === 'O') status = 'Победил компьютер.'
  else if (isDraw) status = 'Ничья.'
  else status = turn === 'X' ? 'Твой ход (X)' : 'Ход компьютера…'

  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-sm text-muted-foreground">{status}</p>
      <div className="grid grid-cols-3 gap-2">
        {board.map((cell, i) => (
          <button
            key={i}
            type="button"
            onClick={() => handleClick(i)}
            disabled={Boolean(cell) || Boolean(winner) || turn !== 'X'}
            className="flex h-16 w-16 items-center justify-center rounded-xl border border-border bg-card/60 text-2xl font-semibold text-foreground transition-colors hover:border-brand/50 disabled:cursor-default"
          >
            {cell}
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={reset}
        className="flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-brand/50 hover:text-foreground"
      >
        <RotateCcw className="h-3 w-3" aria-hidden="true" />
        Заново
      </button>
    </div>
  )
}
