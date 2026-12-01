(() => {
  if (window.self !== window.top) return

  const scale = Math.max(
    0.4,
    Math.min(
      1.2,
      (window.innerWidth - 48) / 375,
      (window.innerHeight - 96) / 812
    )
  )
  const root = document.documentElement
  root.classList.add('pa-standalone')
  root.style.setProperty('--pa-standalone-scale', String(scale))

  let device = document.querySelector('.sim-phone, .sim')
  let screen = device?.querySelector('.sim-screen, .sim__screen')

  if (!device || !screen) {
    device = document.createElement('div')
    screen = document.createElement('div')
    device.className = 'pa-standalone-device'
    screen.className = 'pa-standalone-screen'
    while (document.body.firstChild) screen.appendChild(document.body.firstChild)
    device.appendChild(screen)
    document.body.appendChild(device)
  } else {
    device.classList.add('pa-standalone-device')
    screen.classList.add('pa-standalone-screen')
  }

  let notch = device.querySelector('.sim-notch, .sim__notch')
  if (!notch) {
    notch = document.createElement('div')
    notch.className = 'pa-standalone-notch'
    device.insertBefore(notch, screen)
  } else {
    notch.classList.add('pa-standalone-notch')
  }

  const stylesheet = document.createElement('link')
  stylesheet.rel = 'stylesheet'
  stylesheet.href = new URL('./app-preview-simulator.css', document.currentScript.src).href
  document.head.appendChild(stylesheet)
})()
