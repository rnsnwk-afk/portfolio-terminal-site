'use client'

import { useState } from 'react'
import { TicTacToe } from './tic-tac-toe'
import { Snake } from './snake'
import { Game2048 } from './game-2048'

const games = [
  { id: 'ttt', label: 'Крестики-нолики', Component: TicTacToe },
  { id: 'snake', label: 'Змейка', Component: Snake },
  { id: '2048', label: '2048', Component: Game2048 },
] as const

type GameId = (typeof games)[number]['id']

export function GamesTab() {
  const [active, setActive] = useState<GameId>('ttt')
  const ActiveGame = games.find((g) => g.id === active)?.Component ?? TicTacToe

  return (
    <div>
      <div className="anim-stagger mb-5 flex gap-2 overflow-x-auto pb-1">
        {games.map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => setActive(g.id)}
            className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition-all duration-200 ${
              active === g.id
                ? 'border-brand bg-brand text-brand-foreground shadow-md shadow-brand/20'
                : 'border-border bg-card/40 text-muted-foreground hover:border-brand/40 hover:text-foreground'
            }`}
          >
            {g.label}
          </button>
        ))}
      </div>
      <div className="flex justify-center">
        <ActiveGame />
      </div>
    </div>
  )
}
