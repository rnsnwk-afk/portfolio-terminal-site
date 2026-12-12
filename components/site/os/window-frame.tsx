'use client'

import { useRef } from 'react'
import { X } from 'lucide-react'

export function WindowFrame({
  title,
  width,
  x,
  y,
  z,
  onClose,
  onFocus,
  onMove,
  children,
}: {
  title: string
  width: number
  x: number
  y: number
  z: number
  onClose: () => void
  onFocus: () => void
  onMove: (dx: number, dy: number) => void
  children: React.ReactNode
}) {
  const dragging = useRef(false)
  const last = useRef({ x: 0, y: 0 })

  function onPointerDown(e: React.PointerEvent) {
    dragging.current = true
    last.current = { x: e.clientX, y: e.clientY }
    ;(e.target as HTMLElement).setPointerCapture(e.pointerId)
    onFocus()
  }
  function onPointerMove(e: React.PointerEvent) {
    if (!dragging.current) return
    const dx = e.clientX - last.current.x
    const dy = e.clientY - last.current.y
    last.current = { x: e.clientX, y: e.clientY }
    onMove(dx, dy)
  }
  function onPointerUp() {
    dragging.current = false
  }

  return (
    <div
      className="anim-window anim-pop absolute left-0 top-0 overflow-hidden rounded-lg border border-border/70 bg-background shadow-2xl"
      style={{ transform: `translate(${x}px, ${y}px)`, width, zIndex: z, willChange: 'transform' }}
      onMouseDown={onFocus}
    >
      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        className="anim-sheen flex cursor-grab items-center gap-2 border-b border-border/60 bg-card/80 px-3 py-2 active:cursor-grabbing"
      >
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-brand/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/40" />
          <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/40" />
        </span>
        <span className="font-mono text-xs text-muted-foreground">{title}</span>
        <button
          type="button"
          onClick={onClose}
          className="ml-auto rounded p-0.5 text-muted-foreground hover:bg-secondary hover:text-foreground"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
      <div className="max-h-[70vh] overflow-y-auto p-4">{children}</div>
    </div>
  )
}
