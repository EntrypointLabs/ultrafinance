declare global {
  interface Window {
    __ofFontCss?: Promise<string>
  }
}

export interface SnapshotSaver {
  save?: (file: { filename: string; data: Blob }) => Promise<unknown>
}

export type SnapshotDone = (ok: boolean, message?: string) => void

const brandMarkPath =
  'M18.7 0L13 13L0 18.7L0 37L25 48L25 52L0 63L0 81.3L13 87L18.7 100L37 100L48 75L52 75L63 100L81.3 100L87 87L100 81.3L100 63L75 52L75 48L100 37L100 18.7L87 13L81.3 0L63 0L52 25L48 25L37 0ZM28 28L28 72L72 72L72 28Z'

function readBlobAsDataUrl(blob: Blob, onDone: (dataUrl: string | null) => void): void {
  const reader = new FileReader()
  reader.onload = function () {
    onDone(reader.result as string)
  }
  reader.onerror = function () {
    onDone(null)
  }
  reader.readAsDataURL(blob)
}

/**
 * Latin Geist @font-face rules with the font files inlined as data URLs, so the font survives inside an
 * SVG foreignObject rendered to canvas. Cached on window so repeated snapshots fetch it once.
 */
function loadEmbeddedFontCss(): Promise<string> {
  return (
    window.__ofFontCss ||
    (window.__ofFontCss = fetch('https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&display=swap')
      .then(function (response) {
        return response.text()
      })
      .then(function (css) {
        const latinFontFaces = css
          .split('@font-face')
          .slice(1)
          .map(function (chunk) {
            return '@font-face' + chunk.split('}')[0] + '}'
          })
          .filter(function (fontFace) {
            return /U\+0000-00FF/.test(fontFace)
          })
        return Promise.all(
          latinFontFaces.map(function (fontFace) {
            const urlMatch = fontFace.match(/url\(([^)]+)\)/)
            if (!urlMatch) return fontFace
            return fetch(urlMatch[1])
              .then(function (response) {
                return response.blob()
              })
              .then(function (blob) {
                return new Promise<string>(function (resolve) {
                  readBlobAsDataUrl(blob, function (dataUrl) {
                    resolve(dataUrl === null ? '' : fontFace.replace(urlMatch[1], dataUrl))
                  })
                })
              })
              .catch(function () {
                return ''
              })
          }),
        ).then(function (fontFaces) {
          return fontFaces.join('\n')
        })
      })
      .catch(function () {
        return ''
      }))
  )
}

function inlineComputedStyles(source: Element, target: Element): void {
  const computed = getComputedStyle(source)
  let css = ''
  for (let index = 0; index < computed.length; index++) {
    const property = computed[index]
    css += property + ':' + computed.getPropertyValue(property) + ';'
  }
  target.setAttribute('style', css)
  for (let index = 0; index < source.children.length; index++)
    if (target.children[index]) inlineComputedStyles(source.children[index], target.children[index])
}

function downloadBlob(blob: Blob, filename: string, revokeAfterMs: number): void {
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = filename
  document.body.appendChild(link)
  link.click()
  link.remove()
  setTimeout(function () {
    URL.revokeObjectURL(link.href)
  }, revokeAfterMs)
}

function isDeclinedError(error: unknown): boolean {
  return !!error && (error as { code?: unknown }).code === 'declined'
}

/**
 * Renders `element` (with a branded footer) to a 3840px-wide PNG and hands it to `saver` when available,
 * otherwise downloads it as `filename`.
 */
export function exportElementSnapshot(
  element: HTMLElement,
  filename: string,
  saver: SnapshotSaver | null,
  done: SnapshotDone,
): void {
  try {
    const themeHost = element.closest('.app') || document.body
    const themeStyles = getComputedStyle(themeHost)
    const surfaceColor = themeStyles.getPropertyValue('--surface').trim() || '#161616'
    const textColor = themeStyles.getPropertyValue('--text').trim() || '#f5f5f4'
    const mutedTextColor = themeStyles.getPropertyValue('--text-3').trim() || '#969694'
    const lineColor = themeStyles.getPropertyValue('--line-2').trim() || '#242424'
    const clone = element.cloneNode(true) as HTMLElement
    inlineComputedStyles(element, clone)
    const sourceNodes = element.querySelectorAll<HTMLElement>('*')
    const clonedNodes = clone.querySelectorAll<HTMLElement>('*')
    for (let index = 0; index < sourceNodes.length; index++) {
      const clonedNode = clonedNodes[index]
      if (!clonedNode) continue
      const scrollLeft = sourceNodes[index].scrollLeft
      const scrollTop = sourceNodes[index].scrollTop
      if (scrollLeft || scrollTop) {
        clonedNode.style.overflow = 'hidden'
        Array.prototype.forEach.call(clonedNode.children, function (child: HTMLElement) {
          child.style.transform = 'translate(' + -scrollLeft + 'px,' + -scrollTop + 'px)'
        })
      }
    }
    Array.prototype.forEach.call(
      clone.querySelectorAll('.snap-btn,.mwc-hit,.kp-tip,.dd-scrim,.dd-menu'),
      function (control: Element) {
        control.remove()
      },
    )
    clone.style.margin = '0'
    const contentWidth = element.offsetWidth
    const contentHeight = element.offsetHeight
    const padding = 28
    const footerHeight = 46
    clone.style.width = contentWidth + 'px'
    clone.style.maxWidth = 'none'
    const snapshotDate = new Date().toISOString().slice(0, 10)
    const frame = document.createElement('div')
    frame.setAttribute('xmlns', 'http://www.w3.org/1999/xhtml')
    frame.setAttribute(
      'style',
      'box-sizing:border-box;width:' +
        (contentWidth + padding * 2) +
        'px;padding:' +
        padding +
        'px;background:' +
        surfaceColor +
        ';font-family:' +
        getComputedStyle(document.body).fontFamily +
        ';',
    )
    frame.appendChild(clone)
    const footer = document.createElement('div')
    footer.setAttribute(
      'style',
      'display:flex;align-items:center;justify-content:space-between;height:' +
        footerHeight +
        'px;margin-top:16px;padding-top:14px;border-top:1px solid ' +
        lineColor +
        ';color:' +
        textColor +
        ';font-size:15px;font-weight:700;',
    )
    footer.innerHTML =
      '<span style="display:flex;align-items:center;gap:10px"><span style="display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:4px;background:' +
      textColor +
      '"><svg width="18" height="18" viewBox="-6 -6 112 112"><path fill-rule="evenodd" fill="' +
      surfaceColor +
      '" d="' +
      brandMarkPath +
      '"/></svg></span>OpenFutures.xyz</span><span style="font-size:12px;font-weight:500;color:' +
      mutedTextColor +
      '">Snapshot ' +
      snapshotDate +
      '</span>'
    frame.appendChild(footer)
    const frameWidth = contentWidth + padding * 2
    const frameHeight = contentHeight + padding * 2 + footerHeight + 16
    const scale = 3840 / frameWidth
    const pendingInlines: Promise<void>[] = []
    Array.prototype.forEach.call(clone.querySelectorAll('img'), function (image: HTMLImageElement) {
      const source = image.getAttribute('src') || ''
      if (!source || source.indexOf('data:') === 0) return
      pendingInlines.push(
        fetch(source)
          .then(function (response) {
            return response.blob()
          })
          .then(function (blob) {
            return new Promise<void>(function (resolve) {
              readBlobAsDataUrl(blob, function (dataUrl) {
                if (dataUrl !== null) image.setAttribute('src', dataUrl)
                resolve()
              })
            })
          })
          .catch(function () {}),
      )
    })
    pendingInlines.push(
      loadEmbeddedFontCss().then(function (fontCss) {
        if (fontCss) {
          const style = document.createElement('style')
          style.textContent = fontCss
          frame.insertBefore(style, frame.firstChild)
        }
      }),
    )
    Promise.all(pendingInlines).then(function () {
      const markup = new XMLSerializer().serializeToString(frame)
      const svg =
        '<svg xmlns="http://www.w3.org/2000/svg" width="' +
        Math.round(frameWidth * scale) +
        '" height="' +
        Math.round(frameHeight * scale) +
        '"><g transform="scale(' +
        scale +
        ')"><foreignObject x="0" y="0" width="' +
        frameWidth +
        '" height="' +
        frameHeight +
        '">' +
        markup +
        '</foreignObject></g></svg>'
      const image = new Image()
      image.onload = function () {
        try {
          const canvas = document.createElement('canvas')
          canvas.width = Math.round(frameWidth * scale)
          canvas.height = Math.round(frameHeight * scale)
          const context = canvas.getContext('2d')!
          context.fillStyle = surfaceColor
          context.fillRect(0, 0, canvas.width, canvas.height)
          context.drawImage(image, 0, 0)
          canvas.toBlob(function (png) {
            if (!png) {
              done(false)
              return
            }
            if (saver && saver.save) {
              saver
                .save({ filename, data: png })
                .then(function () {
                  done(true)
                })
                .catch(function (error: unknown) {
                  done(false, isDeclinedError(error) ? 'Snapshot not saved.' : 'Saving is not available here.')
                })
              return
            }
            downloadBlob(png, filename, 4e3)
            done(true)
          }, 'image/png')
        } catch {
          done(false)
        }
      }
      image.onerror = function () {
        done(false)
      }
      image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)
    })
  } catch {
    done(false)
  }
}

export function downloadShareCard(done: (ok: boolean) => void): void {
  try {
    const card = document.getElementById('share-card')
    if (!card) {
      done(false)
      return
    }
    const clone = card.cloneNode(true) as HTMLElement
    inlineComputedStyles(card, clone)
    clone.style.margin = '0'
    const width = card.offsetWidth
    const height = card.offsetHeight
    const pixelRatio = 3
    const markup = new XMLSerializer().serializeToString(clone)
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="' +
      width * pixelRatio +
      '" height="' +
      height * pixelRatio +
      '"><g transform="scale(' +
      pixelRatio +
      ')"><foreignObject x="0" y="0" width="' +
      width +
      '" height="' +
      height +
      '">' +
      markup +
      '</foreignObject></g></svg>'
    const image = new Image()
    image.onload = function () {
      try {
        const canvas = document.createElement('canvas')
        canvas.width = width * pixelRatio
        canvas.height = height * pixelRatio
        const context = canvas.getContext('2d')!
        context.drawImage(image, 0, 0)
        canvas.toBlob(function (png) {
          if (!png) {
            done(false)
            return
          }
          downloadBlob(png, 'openfutures-share.png', 2e3)
          done(true)
        }, 'image/png')
      } catch {
        done(false)
      }
    }
    image.onerror = function () {
      done(false)
    }
    image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)
  } catch {
    done(false)
  }
}
