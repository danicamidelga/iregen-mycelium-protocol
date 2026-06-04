import Phaser from 'phaser'

/**
 * Placeholder scene for the mycelial network board.
 *
 * This intentionally renders only a faint hint of the future network (a few
 * pulsing spore nodes connected by hyphae) so the Phaser canvas is visibly
 * mounted and ready. The real interactive graph of the 8 Forms of Capital will
 * be rendered here in a later phase.
 */
export class MyceliumScene extends Phaser.Scene {
  private graphics!: Phaser.GameObjects.Graphics
  private nodes: { x: number; y: number; phase: number }[] = []

  constructor() {
    super('MyceliumScene')
  }

  create() {
    const { width, height } = this.scale
    this.graphics = this.add.graphics()

    const count = 7
    for (let i = 0; i < count; i++) {
      this.nodes.push({
        x: Phaser.Math.Between(60, width - 60),
        y: Phaser.Math.Between(60, height - 60),
        phase: Phaser.Math.FloatBetween(0, Math.PI * 2),
      })
    }

    this.add
      .text(width / 2, height / 2, 'Red Micelial — lienzo listo', {
        fontFamily: 'ui-sans-serif, system-ui, sans-serif',
        fontSize: '16px',
        color: '#2dd4bf',
      })
      .setOrigin(0.5)
      .setAlpha(0.5)

    this.scale.on('resize', this.handleResize, this)
  }

  private handleResize(gameSize: Phaser.Structs.Size) {
    this.cameras.resize(gameSize.width, gameSize.height)
  }

  update(time: number) {
    const g = this.graphics
    g.clear()

    // Hyphae (connections between spore nodes).
    g.lineStyle(1, 0x166534, 0.4)
    for (let i = 0; i < this.nodes.length; i++) {
      const a = this.nodes[i]
      const b = this.nodes[(i + 1) % this.nodes.length]
      g.lineBetween(a.x, a.y, b.x, b.y)
    }

    // Pulsing spore nodes.
    for (const node of this.nodes) {
      const pulse = 4 + Math.sin(time / 600 + node.phase) * 2
      g.fillStyle(0x4ade80, 0.85)
      g.fillCircle(node.x, node.y, pulse)
      g.lineStyle(1, 0x4ade80, 0.25)
      g.strokeCircle(node.x, node.y, pulse + 6)
    }
  }
}
