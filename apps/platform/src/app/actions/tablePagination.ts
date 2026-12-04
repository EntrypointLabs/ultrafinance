import type { PlatformControllerInstance } from '../platformController'

export type PaginationHost = Pick<PlatformControllerInstance, 'state' | 'setState'>

export interface PageButton {
  label: string
  cls: string
  /** `aria-current` value. */
  cur: 'page' | 'false'
  go: () => void
}

export interface TablePager {
  /** `1 to 10 of 42` or `0 results`. */
  text: string
  prev: () => void
  next: () => void
  prevDis: boolean
  nextDis: boolean
  nums: PageButton[]
  multi: boolean
}

export interface PaginatedTable<Row> {
  rows: (Row & { num: string })[]
  pager: TablePager
}

export interface PaginateTableOptions {
  /** Key of this table's page in `state.tpg`. */
  tableKey: string
  pageSize?: number
  /** Page per table as of this render. */
  currentPages: Record<string, number> | undefined
  /** Mobile shows every row up to the current page instead of a single page. */
  isMobile: boolean
}

export function setTablePage(host: PaginationHost, tableKey: string, page: number, pageCount: number): void {
  const pages = Object.assign({}, host.state.tpg)
  pages[tableKey] = Math.max(0, Math.min(pageCount - 1, page))
  host.setState({ tpg: pages })
}

function visiblePageIndexes(pageCount: number, currentPage: number): number[] {
  const indexes: number[] = []
  for (let page = 0; page < pageCount; page++)
    if (
      pageCount <= 7 ||
      page === 0 ||
      page === pageCount - 1 ||
      Math.abs(page - currentPage) <= 1 ||
      (currentPage <= 2 && page <= 3) ||
      (currentPage >= pageCount - 3 && page >= pageCount - 4)
    )
      indexes.push(page)
  return indexes
}

/** Slices `items` to the current page and builds the pager: first, last and neighbouring pages, with gaps as `…`. */
export function paginateTable<Row extends object>(
  host: PaginationHost,
  items: Row[],
  { tableKey, pageSize = 10, currentPages, isMobile }: PaginateTableOptions,
): PaginatedTable<Row> {
  const itemCount = items.length
  const pageCount = Math.max(1, Math.ceil(itemCount / pageSize))
  const currentPage = Math.min((currentPages || {})[tableKey] || 0, pageCount - 1)
  const pageStart = currentPage * pageSize
  const goToPage = (page: number) => () => setTablePage(host, tableKey, page, pageCount)

  const pageIndexes = visiblePageIndexes(pageCount, currentPage)
  const pageButtons: PageButton[] = []
  pageIndexes.forEach((page, position) => {
    if (position > 0 && page - pageIndexes[position - 1] > 1)
      pageButtons.push({
        label: '…',
        cls: 'pgx-n pgx-gap',
        cur: 'false',
        go: function () {},
      })
    pageButtons.push({
      label: String(page + 1),
      cls: 'pgx-n' + (page === currentPage ? ' is-on' : ''),
      cur: page === currentPage ? 'page' : 'false',
      go: goToPage(page),
    })
  })

  const firstShownIndex = isMobile ? 0 : pageStart
  return {
    rows: items
      .slice(firstShownIndex, pageStart + pageSize)
      .map((item, offset) => Object.assign({}, item, { num: String(firstShownIndex + offset + 1) })),
    pager: {
      text: itemCount
        ? pageStart + 1 + ' to ' + Math.min(itemCount, pageStart + pageSize) + ' of ' + itemCount
        : '0 results',
      prev: goToPage(currentPage - 1),
      next: goToPage(currentPage + 1),
      prevDis: currentPage === 0,
      nextDis: currentPage >= pageCount - 1,
      nums: pageButtons,
      multi: pageCount > 1,
    },
  }
}
