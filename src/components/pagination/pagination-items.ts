export type PaginationEntry = number | 'start-ellipsis' | 'end-ellipsis';

export function getPaginationItems(
  page: number,
  pageCount: number,
): PaginationEntry[] {
  if (pageCount <= 7) {
    return Array.from({ length: pageCount }, (_, index) => index + 1);
  }

  const start = Math.min(Math.max(page - 1, 3), pageCount - 4);
  const end = start + 2;

  return [
    1,
    start > 3 ? 'start-ellipsis' : 2,
    start,
    start + 1,
    end,
    end < pageCount - 2 ? 'end-ellipsis' : pageCount - 1,
    pageCount,
  ];
}
