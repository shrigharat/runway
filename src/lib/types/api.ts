/**
 * @description The cursor for pagination.
 * @example "5:3:1"
 * @description The first number is the page number, the second number is the group number, the third number is the item number.
 * @description The page number is the page number, the group number is the group number, the item number is the item number.
 * @description The page number is the page number, the group number is the group number, the item number is the item number.
 *
 * @link https://developers.plane.so/api-reference/introduction#cursor-format
 */
type PaginationCursor = `${number}:${number}:${number}`;

/**
 * @description The response for pagination.
 * @template T The type of the items in the results.
 * @link https://developers.plane.so/api-reference/introduction#cursor-format
 */
type PaginationResponse<T> = {
  grouped_by: null;
  sub_grouped_by: null;
  total_count: number;
  next_cursor: PaginationCursor;
  prev_cursor: PaginationCursor;
  next_page_results: boolean;
  prev_page_results: boolean;
  count: number;
  total_pages: number;
  total_results: number;
  extra_stats: null;
  results: T[];
};

export type { PaginationCursor, PaginationResponse };
