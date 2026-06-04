import { useEffect, useRef } from 'react'
import Phaser from 'phaser'
import { MyceliumScene } from '../game/MyceliumScene'

/**
 * Mounts the Phaser game inside a responsive container. This is the (currently
 * placeholder) canvas where the interactive mycelial network of capitals will
 * be rendered in a later phase.
 */
export function MyceliumCanvas() {
  const containerRef = useRef<HTMLDivElement>(null)
  const gameRef = useRef<Phaser.Game | null>(null)

  useEffect(() => {
    if (!containerRef.current || gameRef.current) return

    const game = new Phaser.Game({
      type: Phaser.AUTO,
      parent: containerRef.current,
      backgroundColor: '#0a0f0d',
      scale: {
        mode: Phaser.Scale.RESIZE,
        autoCenter: Phaser.Scale.CENTER_BOTH,
      },
      scene: [MyceliumScene],
    })
    gameRef.current = game

    return () => {
      game.destroy(true)
      gameRef.current = null
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="h-full min-h-[420px] w-full overflow-hidden rounded-xl border border-mycelium-border bg-mycelium-bg"
      aria-label="Lienzo de la red micelial"
    />
  )
}
