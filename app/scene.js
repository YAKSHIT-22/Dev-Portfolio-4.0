import * as THREE from 'three'

// Use one WebGL context for two scenes that never share the viewport on normal screens.
export function createScene(sky, sculpture, hero) {
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true })
  if (!context) return
  const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  const flock = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(36, 2, 1, 800)
  camera.position.z = 246
  const ink = new THREE.MeshBasicMaterial({ color: 0x301811, side: THREE.DoubleSide })
  const wing = new THREE.BufferGeometry()
  wing.setAttribute('position', new THREE.Float32BufferAttribute([
    0,0,0, 6,5,-1, 16,7,1, 9,4,2, 0,-2,4,
  ], 3))
  wing.setIndex([0,1,3,1,2,3,0,3,4])
  const formation = [
    [-130,-35,-20,.54], [-78,-3,5,.82], [-35,-39,-35,.65],
    [9,17,12,.72], [50,6,-44,.46], [79,52,-10,.55], [149,39,-48,.43],
  ]
  const birds = formation.map(([x,y,z,size], i) => {
    const bird = new THREE.Group()
    for (const direction of [-1,1]) {
      const mesh = new THREE.Mesh(wing, ink)
      mesh.scale.x = direction
      bird.add(mesh)
    }
    bird.scale.setScalar(size)
    bird.position.set(x,y,z)
    bird.rotation.z = Math.sin(i*4) * .33
    flock.add(bird)
    return bird
  })

  const studio = new THREE.Scene()
  const lens = new THREE.PerspectiveCamera(39, 1, .1, 50)
  lens.position.z = 6
  const knot = new THREE.Mesh(
    new THREE.TorusKnotGeometry(.93, .34, 210, 28, 2, 3),
    new THREE.MeshStandardMaterial({ color: 0xff5916, metalness: .32, roughness: .26 }),
  )
  studio.add(knot, new THREE.HemisphereLight(0xfff4dd, 0xa73616, 1.55))
  const key = new THREE.DirectionalLight(0xffffff, 3.2)
  key.position.set(3, 5, 4)
  const rim = new THREE.DirectionalLight(0xffdbb6, 3.7)
  rim.position.set(-4, 1, -2)
  studio.add(key, rim)

  let target, frame, last = 0, time = 0
  const pointer = new THREE.Vector2()
  const follow = new THREE.Vector2()
  const visible = new Set()
  function resize() {
    if (target) renderer.setSize(target.clientWidth, target.clientHeight, false)
  }
  const sizes = new ResizeObserver(resize)
  sizes.observe(sky)
  sizes.observe(sculpture)
  function render(now) {
    frame = requestAnimationFrame(render)
    if (now - last < 1000 / 45) return
    time += Math.min(.05, (now-last)/1000)
    last = now
    follow.lerp(pointer, .06)
    if (target === sky) {
      birds.forEach((bird, i) => {
        const phase = i * 2.4 + time
        bird.position.x = formation[i][0] + Math.sin(phase*.56)*10
        bird.position.y = formation[i][1] + Math.cos(phase*.74)*6
        bird.rotation.z = Math.sin(phase*.8)*.32
        bird.children.forEach((mesh, side) => {
          mesh.rotation.z = (side === 0 ? -1 : 1) * (.31 * Math.sin(time * 3.4 + i*1.7) - .1)
          mesh.rotation.y = .4 * Math.cos(phase)
        })
      })
      camera.position.x = follow.x * 16
      camera.position.y = -follow.y * 10
      renderer.render(flock, camera)
    } else {
      knot.rotation.set(time*.24 + follow.y, time*.35 + follow.x, time*.13)
      renderer.render(studio, lens)
    }
    target.classList.add('rendered')
  }
  function sync() {
    const next = document.hidden ? null : visible.has(sky) ? sky : visible.has(sculpture) ? sculpture : null
    if (target === next) return
    cancelAnimationFrame(frame)
    target?.classList.remove('rendered')
    target = next
    if (target) {
      target.append(canvas)
      resize()
      frame = requestAnimationFrame(render)
    }
  }
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) visible.add(entry.target)
      else visible.delete(entry.target)
    }
    sync()
  })
  observer.observe(sky)
  observer.observe(sculpture)
  function point(e) {
    const bounds = e.currentTarget.getBoundingClientRect()
    pointer.set((e.clientX-bounds.left)/bounds.width-.5, (e.clientY-bounds.top)/bounds.height-.5)
  }
  function center() { pointer.set(0,0) }
  for (const region of [hero, sculpture]) {
    region.addEventListener('pointermove', point)
    region.addEventListener('pointerleave', center)
  }
  document.addEventListener('visibilitychange', sync)
  return () => {
    observer.disconnect()
    sizes.disconnect()
    document.removeEventListener('visibilitychange', sync)
    for (const region of [hero, sculpture]) {
      region.removeEventListener('pointermove', point)
      region.removeEventListener('pointerleave', center)
    }
    cancelAnimationFrame(frame)
    target?.classList.remove('rendered')
    canvas.remove()
    wing.dispose()
    ink.dispose()
    knot.geometry.dispose()
    knot.material.dispose()
    renderer.dispose()
    renderer.forceContextLoss()
  }
}
