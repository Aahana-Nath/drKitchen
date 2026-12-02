export async function captureQuizResult(popup: HTMLElement, personalityName: string): Promise<Blob> {
  const { toBlob } = await import('html-to-image')
  await document.fonts.ready
  const frame = document.createElement('div')
  frame.style.cssText = 'position:fixed;left:-100000px;top:0;pointer-events:none;'
  frame.setAttribute('aria-hidden', 'true')
  frame.inert = true
  const copy = document.createElement('div')
  for (const attribute of popup.attributes) {
    if (!['open', 'id', 'aria-labelledby', 'aria-modal'].includes(attribute.name)) {
      copy.setAttribute(attribute.name, attribute.value)
    }
  }
  copy.innerHTML = popup.innerHTML
  copy.querySelectorAll('[id]').forEach(node => node.removeAttribute('id'))
  copy.querySelectorAll('video, .result-match-packet, .result-footer, .qp-close').forEach(node => node.remove())
  copy.querySelectorAll<HTMLElement>('.mascot img, .result-match-bowl').forEach(image => {
    image.style.visibility = 'visible'
    image.style.opacity = '1'
  })
  const caption = document.createElement('p')
  caption.textContent = `DrKitchen told me I'm a ${personalityName}!`
  caption.style.cssText = 'grid-column:1 / -1;margin:8px 0 0;text-align:center;color:var(--quiz-gold);font:600 22px/1.4 var(--font-display);'
  copy.querySelector('.quiz-result')?.append(caption)
  Object.assign(copy.style, {
    position: 'relative', inset: 'auto', margin: '0',
    width: `${popup.getBoundingClientRect().width}px`,
    maxWidth: 'none', maxHeight: 'none', height: 'auto',
    overflow: 'visible', boxShadow: 'none', transform: 'none',
  })
  frame.append(copy)
  document.body.append(frame)
  try {
    await Promise.all(Array.from(copy.querySelectorAll('img')).map(image => image.decode()))
    const blob = await toBlob(copy, {
      pixelRatio: 2,
      cacheBust: false,
      preferredFontFormat: 'woff2',
    })
    if (!blob) throw new Error('The personality image could not be generated.')
    return blob
  } finally {
    frame.remove()
  }
}

export function downloadQuizImage(blob: Blob, personalityId: string) {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `drkitchen-${personalityId}.png`
  document.body.append(link)
  try {
    link.click()
  } finally {
    link.remove()
    setTimeout(() => URL.revokeObjectURL(url), 60_000)
  }
}
