export function handleLink(action) {
  if (!action) return

  if (action.startsWith('http') || action.startsWith('mailto:')) {
    window.open(action, '_blank', 'noopener')
    return
  }

  const withoutProtocol = action.replace(/https?:\/\//, '')
  window.open(`https://${withoutProtocol}`, '_blank', 'noopener')
}
