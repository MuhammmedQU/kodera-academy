import { useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, ArrowUpDown, CheckCircle2, Table2 } from 'lucide-react';
import { Alert, Badge } from '@/components/ui';
import {
  MAX_SQL_OUTPUT_CHARS,
  MAX_SQL_ROWS_PER_STATEMENT,
  type SqlDisplayCell,
  type SqlStatementResult,
} from '@/features/sql-runner/sqlEngine';

interface SqlResultTableProps {
  result: SqlStatementResult;
  showHeader?: boolean;
}

type SortDirection = 'asc' | 'desc';

function compareSqlCells(a: SqlDisplayCell, b: SqlDisplayCell, dir: SortDirection): number {
  const mult = dir === 'asc' ? 1 : -1;
  if (a === null && b === null) return 0;
  if (a === null) return 1;
  if (b === null) return -1;
  if (typeof a === 'number' && typeof b === 'number') {
    return (a - b) * mult;
  }
  return String(a).localeCompare(String(b), 'az', { numeric: true, sensitivity: 'base' }) * mult;
}

export function SqlResultTable({ result, showHeader = true }: SqlResultTableProps) {
  const [sortColIndex, setSortColIndex] = useState<number | null>(null);
  const [sortDir, setSortDir] = useState<SortDirection>('asc');

  const sortedRows = useMemo(() => {
    if (sortColIndex === null) return result.rows;
    return [...result.rows].sort((rowA, rowB) =>
      compareSqlCells(rowA[sortColIndex] ?? null, rowB[sortColIndex] ?? null, sortDir),
    );
  }, [result.rows, sortColIndex, sortDir]);

  const handleToggleSort = (colIdx: number) => {
    if (sortColIndex !== colIdx) {
      setSortColIndex(colIdx);
      setSortDir('asc');
      return;
    }
    if (sortDir === 'asc') {
      setSortDir('desc');
      return;
    }
    setSortColIndex(null);
  };

  // Non-SELECT statement (INSERT / UPDATE / DELETE / CREATE / DROP)
  if (result.columns.length === 0) {
    return (
      <div
        data-testid={`sql-dml-result-${result.statementIndex}`}
        className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50/75 px-3.5 py-2.5 text-xs text-emerald-950"
      >
        <div className="flex min-w-0 items-center gap-2">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
          <span className="truncate font-mono text-[11px]">{result.statementPreview}</span>
        </div>
        <Badge variant="success">
          {result.rowsAffected > 0
            ? `${result.rowsAffected} sətir dəyişdirildi`
            : 'Əmr uğurla icra olundu'}
        </Badge>
      </div>
    );
  }

  return (
    <div className="min-w-0 space-y-2" data-testid={`sql-result-table-${result.statementIndex}`}>
      {showHeader && (
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex min-w-0 items-center gap-1.5 text-zinc-600">
            <Table2 className="h-3.5 w-3.5 shrink-0 text-[#4338CA]" />
            <span className="truncate font-mono text-[11px]">{result.statementPreview}</span>
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            <Badge variant="neutral">
              {result.rowCount} sətir • {result.columns.length} sütun
            </Badge>
            {sortColIndex !== null && (
              <Badge variant="brand">
                Sıralı: {result.columns[sortColIndex]} ({sortDir.toUpperCase()})
              </Badge>
            )}
          </div>
        </div>
      )}

      {(result.rowLimitReached || result.outputTruncated) && (
        <Alert variant="warning">
          {result.rowLimitReached
            ? `Nəticə maksimum ${MAX_SQL_ROWS_PER_STATEMENT} sətir təhlükəsizlik limitinə görə məhdudlaşdırıldı. Daha dəqiq nəticə üçün WHERE və ya LIMIT istifadə edin.`
            : `Nəticə ${MAX_SQL_OUTPUT_CHARS.toLocaleString()} simvol çıxış ölçüsü limitini aşdığı üçün kəsildi.`}
        </Alert>
      )}

      {result.rows.length === 0 ? (
        <div className="rounded-xl border border-zinc-200 bg-[#FAFAF9] p-4 text-center text-xs text-zinc-500">
          Sorğu uğurla icra olundu, lakin şərtə uyğun <strong>0 sətir</strong> qaytarıldı.
        </div>
      ) : (
        <div className="max-h-80 overflow-auto rounded-xl border border-zinc-200 bg-white">
          <table className="w-full border-collapse text-left text-xs">
            <thead className="sticky top-0 z-10 bg-zinc-900 text-zinc-100">
              <tr>
                <th
                  scope="col"
                  className="w-10 border-b border-zinc-800 px-2.5 py-2 text-center font-mono text-[11px] font-semibold text-zinc-400"
                >
                  #
                </th>
                {result.columns.map((col, colIdx) => {
                  const isSorted = sortColIndex === colIdx;
                  const ariaSort = isSorted
                    ? sortDir === 'asc'
                      ? 'ascending'
                      : 'descending'
                    : 'none';
                  return (
                    <th
                      key={`${col}-${colIdx}`}
                      scope="col"
                      aria-sort={ariaSort}
                      className="border-b border-zinc-800 px-3 py-2 font-mono text-[11px] font-semibold whitespace-nowrap"
                    >
                      <button
                        type="button"
                        onClick={() => handleToggleSort(colIdx)}
                        className="inline-flex items-center gap-1 text-left text-zinc-100 transition-colors hover:text-[#F59E0B] focus-visible:underline focus-visible:outline-none"
                      >
                        <span>{col}</span>
                        {isSorted ? (
                          sortDir === 'asc' ? (
                            <ArrowUp className="h-3 w-3 text-[#F59E0B]" aria-hidden="true" />
                          ) : (
                            <ArrowDown className="h-3 w-3 text-[#F59E0B]" aria-hidden="true" />
                          )
                        ) : (
                          <ArrowUpDown className="h-3 w-3 text-zinc-500" aria-hidden="true" />
                        )}
                      </button>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {sortedRows.map((row, rowIdx) => (
                <tr key={rowIdx} className="hover:bg-[#EEF2FF]/40">
                  <td className="px-2.5 py-2 text-center font-mono text-[11px] text-zinc-400">
                    {rowIdx + 1}
                  </td>
                  {row.map((cell, cellIdx) => (
                    <td
                      key={cellIdx}
                      className={`max-w-[260px] truncate px-3 py-2 align-top ${
                        typeof cell === 'number'
                          ? 'font-mono font-medium text-[#312E81] tabular-nums'
                          : 'text-[#18181B]'
                      }`}
                      title={cell === null ? 'NULL' : String(cell)}
                    >
                      {cell === null ? (
                        <span className="inline-block rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-zinc-500 italic">
                          NULL
                        </span>
                      ) : (
                        String(cell)
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
