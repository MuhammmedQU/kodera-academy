import { useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Database,
  Eye,
  KeyRound,
  Link2,
  RotateCcw,
  Table2,
} from 'lucide-react';
import { Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui';
import type { SqlSchemaTable } from '@/features/sql-runner/sqlEngine';

interface SqlSchemaBrowserProps {
  datasetTitle: string;
  schema: SqlSchemaTable[];
  loading?: boolean;
  resetting?: boolean;
  onPreviewTable: (tableName: string) => void;
  onResetDatabase: () => void;
}

export function SqlSchemaBrowser({
  datasetTitle,
  schema,
  loading = false,
  resetting = false,
  onPreviewTable,
  onResetDatabase,
}: SqlSchemaBrowserProps) {
  const [collapsedTables, setCollapsedTables] = useState<Record<string, boolean>>({});

  const toggleTable = (name: string) => {
    setCollapsedTables((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  return (
    <Card className="border-zinc-200/90" data-testid="sql-schema-browser">
      <CardHeader className="pb-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle as="h3" className="flex items-center gap-2 text-sm font-bold text-[#18181B]">
            <Database className="h-4 w-4 text-[#4338CA]" />
            Verilənlər Bazası Sxemi
          </CardTitle>
          <Button
            type="button"
            variant="outline"
            size="sm"
            isLoading={resetting}
            onClick={onResetDatabase}
            data-testid="sql-reset-db-btn"
            className="min-h-8 px-2.5 text-xs"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Bazanı sıfırla
          </Button>
        </div>
        <CardDescription className="text-xs">
          Aktiv uydurma baza: <span className="font-semibold text-[#18181B]">{datasetTitle}</span>{' '}
          ({schema.length} cədvəl)
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-2.5 pt-0">
        {loading && schema.length === 0 ? (
          <p className="rounded-xl border border-dashed border-zinc-200 bg-[#FAFAF9] p-4 text-center text-xs text-zinc-500">
            SQLite sxemi yüklənir...
          </p>
        ) : schema.length === 0 ? (
          <p className="rounded-xl border border-dashed border-zinc-200 bg-[#FAFAF9] p-4 text-center text-xs text-zinc-500">
            Hazırda aktiv cədvəl yoxdur. &ldquo;Bazanı sıfırla&rdquo; düyməsi ilə nümunə bazanı
            bərpa edə bilərsiniz.
          </p>
        ) : (
          schema.map((table) => {
            const isCollapsed = Boolean(collapsedTables[table.name]);
            return (
              <div
                key={table.name}
                data-testid={`schema-table-${table.name}`}
                className="overflow-hidden rounded-xl border border-zinc-200/90 bg-[#FAFAF9]"
              >
                <div className="flex items-center justify-between gap-2 bg-white px-3 py-2">
                  <button
                    type="button"
                    onClick={() => toggleTable(table.name)}
                    aria-expanded={!isCollapsed}
                    className="flex min-w-0 flex-1 items-center gap-1.5 text-left text-xs font-bold text-[#18181B] hover:text-[#4338CA]"
                  >
                    {isCollapsed ? (
                      <ChevronRight className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                    )}
                    <Table2 className="h-3.5 w-3.5 shrink-0 text-[#4338CA]" />
                    <span className="truncate font-mono">{table.name}</span>
                  </button>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <Badge variant="neutral" data-testid={`schema-rowcount-${table.name}`}>
                      {table.rowCount} sətir
                    </Badge>
                    <button
                      type="button"
                      onClick={() => onPreviewTable(table.name)}
                      title={`${table.name} cədvəlinə bax`}
                      data-testid={`schema-preview-${table.name}`}
                      className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-[#FAFAF9] px-2 py-1 text-[11px] font-semibold text-[#4338CA] transition-colors hover:bg-[#EEF2FF]"
                    >
                      <Eye className="h-3 w-3" />
                      Bax
                    </button>
                  </div>
                </div>

                {!isCollapsed && (
                  <ul className="divide-y divide-zinc-200/60 border-t border-zinc-200/80 px-3 py-1.5 text-[11px]">
                    {table.columns.map((col) => (
                      <li
                        key={col.name}
                        className="flex flex-wrap items-center justify-between gap-1.5 py-1"
                      >
                        <div className="flex min-w-0 items-center gap-1.5">
                          <span className="font-mono font-semibold text-[#18181B]">{col.name}</span>
                          {col.primaryKey && (
                            <span
                              title="Primary Key"
                              className="inline-flex items-center gap-0.5 rounded bg-amber-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-amber-900"
                            >
                              <KeyRound className="h-2.5 w-2.5" />
                              PK
                            </span>
                          )}
                          {col.foreignKeyTarget && (
                            <span
                              title={`Foreign Key -> ${col.foreignKeyTarget}`}
                              className="inline-flex items-center gap-0.5 rounded bg-[#EEF2FF] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#312E81]"
                            >
                              <Link2 className="h-2.5 w-2.5" />
                              {col.foreignKeyTarget}
                            </span>
                          )}
                        </div>
                        <span className="font-mono text-[10px] text-zinc-500 uppercase">
                          {col.type}
                          {col.notNull ? ' • NOT NULL' : ''}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })
        )}
      </CardContent>
    </Card>
  );
}
