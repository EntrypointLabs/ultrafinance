import type { PlatformScreen, SetPlatformState, VenueSelections } from '../platformState'

export function navigateToScreen(setState: SetPlatformState, screen: PlatformScreen): void {
  setState({
    screen,
    sheet: 'closed',
    vpanel: false,
    drawer: 'closed',
    profile: false,
    watchOpen: null,
  })
}

/**
 * Opens `symbol` on the trade screen and closes every panel covering it. Passing `venueId` also pins that venue for
 * the symbol; `venueSelections` must be the current selections so other symbols keep theirs.
 */
export function selectMarket(
  setState: SetPlatformState,
  venueSelections: VenueSelections,
  symbol: string,
  venueId?: string,
): void {
  const nextVenueSelections = Object.assign({}, venueSelections)
  if (venueId) nextVenueSelections[symbol] = venueId
  setState({
    sym: symbol,
    venue: nextVenueSelections,
    hover: null,
    screen: 'detail',
    drawer: 'closed',
    vpanel: false,
    watchOpen: null,
    profile: false,
    limit: '',
  })
}

/** Closes sheets, drawers and panels. The market watch panel only closes on mobile, where it covers the screen. */
export function closeOverlays(setState: SetPlatformState, isMobile: boolean, watchOpen: string | null): void {
  setState({
    sheet: 'closed',
    drawer: 'closed',
    vpanel: false,
    profile: false,
    watchOpen: isMobile ? null : watchOpen,
  })
}
