export function styleFromCss(cssText) {
  const style = {}
  String(cssText)
    .split(';')
    .forEach((declaration) => {
      const separatorIndex = declaration.indexOf(':')
      if (separatorIndex < 0) return
      const property = declaration.slice(0, separatorIndex).trim()
      const value = declaration.slice(separatorIndex + 1).trim()
      if (!property) return
      const key = property.startsWith('--') ? property : property.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase())
      style[key] = value
    })
  return style
}
