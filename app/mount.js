import { email } from './portfolio'

let gsapReady
function loadGsap() {
  if (!gsapReady) {
    gsapReady = new Promise(resolve => {
      const script = document.createElement('script')
      script.src = 'https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js'
      script.onload = () => resolve(window.gsap)
      script.onerror = () => resolve(null)
      document.head.appendChild(script)
    })
  }
  return gsapReady
}

// Preserve motion in the downloadable preview if the CDN is unreachable.
function animateOffline(hero) {
  const animations = new Set()
  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue
      observer.unobserve(target)
      const effect = target.animate([
        { opacity: 0, transform: 'translateY(22px)' },
        { opacity: 1, transform: 'translateY(0)' },
      ], { duration: 640, easing: 'cubic-bezier(.2,.7,.2,1)' })
      animations.add(effect)
      effect.onfinish = () => animations.delete(effect)
    }
  })
  document.querySelectorAll('[data-reveal]').forEach(node => {
    if (node.getBoundingClientRect().top > innerHeight) observer.observe(node)
  })
  hero.classList.add('offline')
  return () => {
    hero.classList.remove('offline')
    observer.disconnect()
    animations.forEach(effect => effect.cancel())
  }
}

function animatePage(gsap, hero, intro) {
  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue
      observer.unobserve(target)
      context.add(() => gsap.from(target, {
        opacity: 0, y: 36, duration: .85, ease: 'power3.out', clearProps: 'opacity,transform',
      }))
    }
  }, { rootMargin: '0px 0px -4% 0px' })

  const magnets = []
  const context = gsap.context(() => {
    if (intro && window.scrollY < 20) {
      gsap.timeline({ defaults: { ease: 'power3.out', clearProps: 'transform,opacity' } })
        .from('.line > span', { yPercent: 25, opacity: 0, stagger: .1, duration: .88 })
        .from('.intro p', { y: 16, opacity: 0, duration: .72 }, .26)
        .from('.hero-base', { y: 10, opacity: 0, duration: .62 }, .35)
    }
    for (const node of document.querySelectorAll('[data-reveal]')) {
      if (node.getBoundingClientRect().top > innerHeight * .8) observer.observe(node)
    }
    document.querySelectorAll('.features article:first-child .project-actions a, .talk').forEach(button => {
      const link = button.closest('a')
      const x = gsap.quickTo(button, 'x', { duration: .45, ease: 'power3.out' })
      const y = gsap.quickTo(button, 'y', { duration: .45, ease: 'power3.out' })
      function magnet(event) {
        if (event.pointerType !== 'mouse') return
        const box = button.getBoundingClientRect()
        const dx = event.clientX - box.left - box.width/2
        const dy = event.clientY - box.top - box.height/2
        const nearby = Math.hypot(dx, dy) < 100
        x(nearby ? dx * .18 : 0)
        y(nearby ? dy * .18 : 0)
      }
      function release() { x(0); y(0) }
      link.addEventListener('pointermove', magnet)
      link.addEventListener('pointerleave', release)
      magnets.push(() => {
        link.removeEventListener('pointermove', magnet)
        link.removeEventListener('pointerleave', release)
      })
    })
    const scenery = hero.querySelector('.scenery')
    const moveX = gsap.quickTo(scenery, 'x', {duration: 1.25, ease: 'power2.out'})
    const moveY = gsap.quickTo(scenery, 'y', {duration: 1.25, ease: 'power2.out'})
    gsap.set(scenery, { scale: 1.032 })
    function follow(event) {
      if (event.pointerType !== 'mouse') return
      moveX((event.clientX / innerWidth - .5) * -16)
      moveY((event.clientY / innerHeight - .5) * -8)
    }
    function reset() { moveX(0); moveY(0) }
    function parallax() {
      const progress = Math.min(window.scrollY / hero.offsetHeight, 1)
      scenery.style.translate = '0 ' + progress * 14 + '%'
    }
    hero.addEventListener('pointermove', follow)
    hero.addEventListener('pointerleave', reset)
    window.addEventListener('scroll', parallax, {passive: true})
    parallax()
    return () => {
      hero.removeEventListener('pointermove', follow)
      hero.removeEventListener('pointerleave', reset)
      window.removeEventListener('scroll', parallax)
      scenery.style.translate = ''
      magnets.forEach(remove => remove())
    }
  })
  return () => { observer.disconnect(); context.revert() }
}

export function mountPortfolio() {
  const select = selector => document.querySelector(selector)
  const hero = select('.hero')
  const header = select('.header')
  const menu = select('.menu')
  const clock = select('.local time')
  const motion = select('.motion')
  const copy = select('.copy')
  const status = select('[role="status"]')
  const controller = new AbortController()
  const listen = (target, event, fn) => target.addEventListener(event, fn, { signal: controller.signal })

  const format = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: true,
  })
  function updateClock() { clock.textContent = format.format(new Date()) }
  updateClock()
  const timer = setInterval(updateClock, 15000)

  function setMenu(open) {
    header.classList.toggle('is-open', open)
    menu.setAttribute('aria-expanded', String(open))
    if (open) select('#nav a').focus({preventScroll: true})
  }
  listen(menu, 'click', () => setMenu(!header.classList.contains('is-open')))
  listen(document, 'click', event => {
    if (!menu.contains(event.target)) setMenu(false)
  })
  listen(document, 'focusin', event => {
    if (!header.contains(event.target)) setMenu(false)
  })
  listen(document, 'keydown', event => {
    if (event.key === 'Escape' && header.classList.contains('is-open')) {
      setMenu(false)
      menu.focus()
    }
  })

  copy.hidden = false
  let timeout
  listen(copy, 'click', async () => {
    try {
      await navigator.clipboard.writeText(email)
      status.textContent = 'Email copied'
    } catch {
      const selection = window.getSelection()
      selection.selectAllChildren(select('.email a'))
      status.textContent = 'Email selected. Use Copy to save it.'
    }
    clearTimeout(timeout)
    timeout = setTimeout(() => {status.textContent = ''}, 3600)
  })

  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let cleanup = () => {}
  function setMotion(enabled, intro = false) {
    cleanup()
    motion.hidden = false
    document.documentElement.classList.toggle('paused', !enabled)
    motion.setAttribute('aria-label', enabled ? 'Pause animations' : 'Play animations')
    if (!enabled) return
    let active = true
    let stopMotion, stopScene
    const start = performance.now()
    const fallback = setTimeout(() => {
      if (active) stopMotion = animateOffline(hero)
    }, 900)
    loadGsap().then(gsap => {
      if (!active) return
      clearTimeout(fallback)
      stopMotion?.()
      stopMotion = gsap
        ? animatePage(gsap, hero, intro && performance.now() - start < 450)
        : animateOffline(hero)
    })
    if (window.WebGL2RenderingContext) {
      import('./scene').then(({ createScene }) => {
        if (active) stopScene = createScene(select('.birds'), select('.sculpture'), hero)
      }).catch(() => { /* Keep the static artwork if WebGL is unavailable. */ })
    }
    cleanup = () => {
      active = false
      clearTimeout(fallback)
      stopMotion?.()
      stopScene?.()
      cleanup = () => {}
    }
  }
  setMotion(!reduced.matches, true)
  listen(reduced, 'change', () => setMotion(!reduced.matches))
  listen(motion, 'click', () => setMotion(document.documentElement.classList.contains('paused')))

  return () => {
    cleanup()
    controller.abort()
    clearInterval(timer)
    clearTimeout(timeout)
    document.documentElement.classList.remove('paused')
  }
}
