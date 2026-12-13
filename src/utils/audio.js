class AmbientSoundEngine {
  constructor() {
    this.ctx = null
    this.gain = null
    this.activeNodes = []
    this.mode = 'off'
  }

  start(mode = 'rain') {
    this.stop()
    if (mode === 'off') return
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return

    this.ctx = new AudioCtx()
    this.gain = this.ctx.createGain()
    this.gain.gain.value = 0.08
    this.gain.connect(this.ctx.destination)
    this.mode = mode

    if (mode === 'pad') {
      ;[220, 277.18, 329.63].forEach((freq) => {
        const osc = this.ctx.createOscillator()
        const subGain = this.ctx.createGain()
        osc.type = 'sine'
        osc.frequency.value = freq
        subGain.gain.value = 0.25
        osc.connect(subGain)
        subGain.connect(this.gain)
        osc.start()
        this.activeNodes.push(osc)
      })
      return
    }

    // Soft filtered noise for rain / ocean
    const bufferSize = this.ctx.sampleRate * 2
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate)
    const data = buffer.getChannelData(0)
    let lastOut = 0
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1
      data[i] = (lastOut + 0.02 * white) / 1.02
      lastOut = data[i]
      data[i] *= mode === 'ocean' ? 2.4 : 1.7
    }

    const noise = this.ctx.createBufferSource()
    noise.buffer = buffer
    noise.loop = true

    const filter = this.ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = mode === 'ocean' ? 420 : 950

    noise.connect(filter)
    filter.connect(this.gain)
    noise.start()
    this.activeNodes.push(noise)
  }

  stop() {
    this.activeNodes.forEach((node) => {
      try {
        node.stop()
      } catch {
        // ignore stopped node
      }
    })
    this.activeNodes = []
    if (this.ctx) {
      this.ctx.close().catch(() => {})
      this.ctx = null
    }
    this.mode = 'off'
  }
}

export const ambientEngine = new AmbientSoundEngine()
