export function smoothScroll(targetId) {
  if (!targetId) return

  const target = document.getElementById(targetId)
  if (!target) return

  target.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
