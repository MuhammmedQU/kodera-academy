import { useCallback, useEffect, useMemo, useState } from 'react';
import { Eye, FileClock, Lock, RotateCcw } from 'lucide-react';
import type { AuditLogEntry } from '@shared/types/domain';
import {
  Alert,
  Badge,
  Button,
  Card,
  CardContent,
  EmptyState,
  Input,
  Modal,
  Pagination,
  Select,
  SkeletonListRows,
} from '@/components/ui';
import { apiRequest, ApiError } from '@/lib/apiClient';
import { formatAuditActionAz, formatDateAz } from '@/lib/formatters';

export function AdminAuditLogsPage() {
  const [logs, setLogs] = useState<AuditLogEntry[]>([]);
  const [search, setSearch] = useState('');
  const [actionFilter, setActionFilter] = useState('all');
  const [actorFilter, setActorFilter] = useState('all');
  const [entityFilter, setEntityFilter] = useState('all');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);

  const [selectedLog, setSelectedLog] = useState<AuditLogEntry | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadLogs = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    setError(null);
    try {
      const qs = new URLSearchParams({ limit: '500' });
      if (fromDate) qs.set('from', fromDate);
      if (toDate) qs.set('to', toDate);
      const data = await apiRequest<AuditLogEntry[]>(`/api/admin/audit-logs?${qs.toString()}`, {
        signal,
      });
      setLogs(data);
    } catch (err) {
      if (signal?.aborted) return;
      setError(err instanceof ApiError ? err.message : 'Audit jurnalı yüklənmədi.');
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, [fromDate, toDate]);

  useEffect(() => {
    const controller = new AbortController();
    void loadLogs(controller.signal);
    return () => controller.abort();
  }, [loadLogs]);

  const actionsList = useMemo(
    () => Array.from(new Set(logs.map((l) => l.action))).sort(),
    [logs],
  );
  const entityTypes = useMemo(
    () => Array.from(new Set(logs.map((l) => l.entity_type))).sort(),
    [logs],
  );
  const actorsList = useMemo(
    () =>
      Array.from(
        new Set(logs.map((l) => l.actor_email || l.actor_id).filter((x): x is string => Boolean(x))),
      ).sort(),
    [logs],
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return logs.filter((log) => {
      if (actionFilter !== 'all' && log.action !== actionFilter) return false;
      if (entityFilter !== 'all' && log.entity_type !== entityFilter) return false;
      if (actorFilter !== 'all' && (log.actor_email || log.actor_id) !== actorFilter) return false;
      if (!q) return true;
      return (
        log.action.toLowerCase().includes(q) ||
        formatAuditActionAz(log.action).toLowerCase().includes(q) ||
        log.entity_type.toLowerCase().includes(q) ||
        (log.actor_email || '').toLowerCase().includes(q) ||
        JSON.stringify(log.metadata ?? {}).toLowerCase().includes(q)
      );
    });
  }, [logs, search, actionFilter, entityFilter, actorFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paginatedLogs = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[#18181B]">
            İnzibati Fəaliyyət Jurnalı
          </h1>
          <p className="mt-1 text-sm text-zinc-600">
            Bütün müraciət qərarları, kurs təyinatları, CMS dəyişiklikləri və tənzimləmə
            yeniləmələri dəyişdirilməz şəkildə saxlanılır.
          </p>
        </div>
        <Badge variant="brand">
          <Lock className="h-3 w-3" />
          Yalnız oxuma (Dəyişdirilməz)
        </Badge>
      </div>

      {error && <Alert variant="error">{error}</Alert>}

      <Card>
        <CardContent className="space-y-3 p-4">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="sm:col-span-2">
              <Input
                placeholder="Əməliyyat, obyekt, admin emaili və ya metadata üzrə axtar..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                aria-label="Audit jurnalı axtarışı"
              />
            </div>
            <Select
              value={actionFilter}
              onChange={(e) => {
                setActionFilter(e.target.value);
                setPage(1);
              }}
              aria-label="Əməliyyat filtri"
            >
              <option value="all">Bütün əməliyyatlar</option>
              {actionsList.map((act) => (
                <option key={act} value={act}>
                  {formatAuditActionAz(act)} ({act})
                </option>
              ))}
            </Select>
            <Select
              value={actorFilter}
              onChange={(e) => {
                setActorFilter(e.target.value);
                setPage(1);
              }}
              aria-label="Administrator filtri"
            >
              <option value="all">Bütün administratorlar</option>
              {actorsList.map((act) => (
                <option key={act} value={act}>
                  {act}
                </option>
              ))}
            </Select>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <Select
              value={entityFilter}
              onChange={(e) => {
                setEntityFilter(e.target.value);
                setPage(1);
              }}
              aria-label="Obyekt növü filtri"
            >
              <option value="all">Bütün obyekt növləri</option>
              {entityTypes.map((et) => (
                <option key={et} value={et}>
                  {et}
                </option>
              ))}
            </Select>
            <Input
              type="date"
              value={fromDate}
              onChange={(e) => {
                setFromDate(e.target.value);
                setPage(1);
              }}
              aria-label="Başlanğıc tarixi"
            />
            <div className="flex items-center gap-2">
              <Input
                type="date"
                value={toDate}
                onChange={(e) => {
                  setToDate(e.target.value);
                  setPage(1);
                }}
                aria-label="Son tarix"
              />
              {(search ||
                actionFilter !== 'all' ||
                actorFilter !== 'all' ||
                entityFilter !== 'all' ||
                fromDate ||
                toDate) && (
                <Button
                  variant="ghost"
                  size="sm"
                  title="Filtrləri sıfırla"
                  onClick={() => {
                    setSearch('');
                    setActionFilter('all');
                    setActorFilter('all');
                    setEntityFilter('all');
                    setFromDate('');
                    setToDate('');
                    setPage(1);
                  }}
                >
                  <RotateCcw className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {loading ? (
        <SkeletonListRows rows={5} />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<FileClock className="h-6 w-6" />}
          title="Audit qeydi tapılmadı"
          description="Seçilmiş filtrə uyğun inzibati fəaliyyət qeydi yoxdur."
        />
      ) : (
        <div className="space-y-2.5">
          {paginatedLogs.map((log) => (
            <Card key={log.id}>
              <CardContent className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center">
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold text-[#18181B]">
                      {formatAuditActionAz(log.action)}
                    </span>
                    <Badge variant="brand" className="font-mono text-[11px]">
                      {log.action}
                    </Badge>
                    <Badge variant="neutral">{log.entity_type}</Badge>
                    <span className="text-xs text-zinc-500">
                      {log.actor_email || (log.actor_role === 'system' ? 'Sistem' : log.actor_id)}
                    </span>
                  </div>
                  {Object.keys(log.metadata).length > 0 && (
                    <pre className="line-clamp-2 overflow-x-auto rounded-lg bg-zinc-50 px-2.5 py-1.5 font-mono text-[11px] break-all whitespace-pre-wrap text-zinc-600">
                      {JSON.stringify(log.metadata)}
                    </pre>
                  )}
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <span className="text-xs text-zinc-400">{formatDateAz(log.created_at)}</span>
                  <Button variant="outline" size="sm" onClick={() => setSelectedLog(log)}>
                    <Eye className="h-3.5 w-3.5" />
                    Ətraflı
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}

          <Pagination
            currentPage={safePage}
            totalItems={filtered.length}
            pageSize={pageSize}
            onPageChange={setPage}
            onPageSizeChange={(size) => {
              setPageSize(size);
              setPage(1);
            }}
          />
        </div>
      )}

      {/* Event Details Modal */}
      <Modal
        open={Boolean(selectedLog)}
        onClose={() => setSelectedLog(null)}
        title={selectedLog ? formatAuditActionAz(selectedLog.action) : 'Audit Qeydi'}
        description={selectedLog ? `ID: ${selectedLog.id}` : ''}
      >
        {selectedLog && (
          <div className="space-y-4 text-xs">
            <div className="grid gap-2 rounded-xl border border-zinc-200 bg-[#FAFAF9] p-4 sm:grid-cols-2">
              <p>
                <strong>Əməliyyat kodu:</strong>{' '}
                <code className="font-mono">{selectedLog.action}</code>
              </p>
              <p>
                <strong>Tarix:</strong> {formatDateAz(selectedLog.created_at)}
              </p>
              <p>
                <strong>İcraçı:</strong>{' '}
                {selectedLog.actor_email || selectedLog.actor_id || 'Sistem'}
              </p>
              <p>
                <strong>İcraçı rolu:</strong> {selectedLog.actor_role}
              </p>
              <p>
                <strong>Obyekt növü:</strong> {selectedLog.entity_type}
              </p>
              <p>
                <strong>Obyekt ID:</strong>{' '}
                <span className="font-mono">{selectedLog.entity_id || '—'}</span>
              </p>
              <p>
                <strong>IP ünvanı:</strong> {selectedLog.ip_address || '—'}
              </p>
              <p className="sm:col-span-2 truncate">
                <strong>Brauzer / User-Agent:</strong> {selectedLog.user_agent || '—'}
              </p>
            </div>

            <div>
              <p className="mb-1.5 font-semibold text-[#18181B]">Əməliyyat Metadatası (JSON):</p>
              <pre className="max-h-60 overflow-auto rounded-xl bg-[#18181B] p-3.5 font-mono text-xs text-zinc-100">
                {JSON.stringify(selectedLog.metadata, null, 2)}
              </pre>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
