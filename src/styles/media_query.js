export const breakpoints = {
  mobile: 480,
  tablet: 768,
  desktop: 1200,
}

export const queries = {
  tabletOnly: `(min-width: ${breakpoints.tablet}px) and (max-width: ${breakpoints.desktop - 1}px)`,
  desktopUp: `(min-width: ${breakpoints.desktop}px)`,
}
