import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Code2,
  Database,
  Filter,
  FolderKanban,
  Search,
  Send,
  Terminal,
} from 'lucide-react';
import {
  ALL_PROJECTS,
  filterProjects,
  getAllProjectTopics,
  PROJECT_DIFFICULTY_LABELS,
  PROJECT_LANGUAGE_LABELS,
  PROJECT_STATUS_LABELS,
  PROJECT_VALIDATION_LABELS,
  PROJECT_VERIFICATION_LABELS,
  type ProjectDifficulty,
  type ProjectLanguage,
  type ProjectStatus,
  type StudentProjectProgressRecord,
} from '@shared/content/projects';
import {
  Badge,
  Button,
  ButtonLink,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  EmptyState,
} from '@/components/ui';
import { useAuth } from '@/app/AuthContext';
import { useRegisterWhatsAppSupportContext } from '@/app/WhatsAppSupportContext';
import {
  cacheServerProjectRows,
  fetchStudentProjectsApi,
  readAllStudentProjectProgress,
} from './projectStorage';

const STATUS_BADGE_VARIANT: Record<
  ProjectStatus,
  'neutral' | 'brand' | 'amber' | 'danger' | 'success'
> = {
  not_started: 'neutral',
  in_progress: 'brand',
  submitted: 'amber',
  needs_revision: 'danger',
  completed: 'success',
};

const DIFFICULTY_BADGE_VARIANT: Record<ProjectDifficulty, 'success' | 'amber' | 'danger'> = {
  beginner: 'success',
  intermediate: 'amber',
  advanced: 'danger',
};

export function ProjectsCatalogPage() {
  const { user } = useAuth();
  useRegisterWhatsAppSupportContext('Layihələr və Praktika', 'Layihə Kataloqu');

  const [search, setSearch] = useState('');
  const [difficulty, setDifficulty] = useState<ProjectDifficulty | 'all'>('all');
  const [language, setLanguage] = useState<ProjectLanguage | 'all'>('all');
  const [topic, setTopic] = useState<string | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<ProjectStatus | 'all'>('all');

  const [progressMap, setProgressMap] = useState<Record<string, StudentProjectProgressRecord>>(() =>
    readAllStudentProjectProgress(user?.profile.id),
  );

  useEffect(() => {
    setProgressMap(readAllStudentProjectProgress(user?.profile.id));
    if (!user?.isActiveStudent) return;
    const controller = new AbortController();
    fetchStudentProjectsApi(controller.signal)
      .then((rows) => {
        if (controller.signal.aborted) return;
        const merged = cacheServerProjectRows(user.profile.id, rows);
        setProgressMap(merged);
      })
      .catch(() => {
        // Fallback smoothly to cached progress if offline
      });
    return () => controller.abort();
  }, [user?.profile.id, user?.isActiveStudent]);

  const allTopics = useMemo(() => getAllProjectTopics(), []);

  const stats = useMemo(() => {
    let inProgress = 0;
    let submitted = 0;
    let needsRevision = 0;
    let completed = 0;
    for (const proj of ALL_PROJECTS) {
      const st = progressMap[proj.slug]?.status ?? 'not_started';
      if (st === 'in_progress') inProgress += 1;
      else if (st === 'submitted') submitted += 1;
      else if (st === 'needs_revision') needsRevision += 1;
      else if (st === 'completed') completed += 1;
    }
    const percent = Math.round((completed / ALL_PROJECTS.length) * 100);
    return {
      total: ALL_PROJECTS.length,
      inProgress,
      submitted,
      needsRevision,
      completed,
      percent,
    };
  }, [progressMap]);

  const filteredProjects = useMemo(() => {
    const base = filterProjects(ALL_PROJECTS, { search, difficulty, language, topic });
    if (statusFilter === 'all') return base;
    return base.filter((p) => (progressMap[p.slug]?.status ?? 'not_started') === statusFilter);
  }, [search, difficulty, language, topic, statusFilter, progressMap]);

  const hasActiveFilters =
    search.trim().length > 0 ||
    difficulty !== 'all' ||
    language !== 'all' ||
    topic !== 'all' ||
    statusFilter !== 'all';

  const resetFilters = () => {
    setSearch('');
    setDifficulty('all');
    setLanguage('all');
    setTopic('all');
    setStatusFilter('all');
  };

  return (
    <div className="space-y-6" data-testid="projects-catalog-page">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-zinc-200 pb-5 sm:flex-row sm:items-end">
        <div className="min-w-0 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="brand">
              <FolderKanban className="h-3 w-3" />
              24 Real Praktik Layihə
            </Badge>
            <Badge variant="neutral">8 Başlanğıc • 8 Orta • 8 İrəli</Badge>
          </div>
          <h1 className="font-display text-2xl font-extrabold text-[#18181B] sm:text-3xl">
            Layihələr və Praktika
          </h1>
          <p className="max-w-3xl text-sm leading-relaxed text-zinc-600">
            Öyrəndiyiniz Python və SQL biliklərini real tətbiqlərə çevirin. Hər layihə addım-addım
            təlimat, qəbul meyarları, inteqrasiya olunmuş kod redaktoru, avtomatik testlər və ya
            müəllim yoxlaması ilə təchiz olunub.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <ButtonLink to="/dashboard/lab" variant="outline" size="sm">
            <Terminal className="h-4 w-4 text-[#4338CA]" />
            Python Sandbox
          </ButtonLink>
          <ButtonLink to="/dashboard/lab?tab=sql" variant="outline" size="sm">
            <Database className="h-4 w-4 text-[#4338CA]" />
            SQL Playground
          </ButtonLink>
        </div>
      </div>

      {/* Progress Summary Strip */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" data-testid="projects-stats-grid">
        <Card>
          <CardContent className="flex items-center justify-between gap-3 p-4">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-zinc-500 uppercase">Cəmi layihə</p>
              <p className="mt-1 font-display text-2xl font-extrabold text-[#18181B]">
                {stats.total}
              </p>
              <p className="text-xs text-zinc-500">Başlanğıc, Orta və İrəli</p>
            </div>
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#4338CA]">
              <FolderKanban className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center justify-between gap-3 p-4">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-zinc-500 uppercase">Davam edir</p>
              <p className="mt-1 font-display text-2xl font-extrabold text-[#18181B]">
                {stats.inProgress}
              </p>
              <p className="text-xs text-zinc-500">Saxlanılmış qaralamalar</p>
            </div>
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
              <Code2 className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center justify-between gap-3 p-4">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-zinc-500 uppercase">Yoxlamada</p>
              <p className="mt-1 font-display text-2xl font-extrabold text-[#18181B]">
                {stats.submitted}
              </p>
              <p className="text-xs text-zinc-500">Müəllim rəyi gözləyir</p>
            </div>
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <Send className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="space-y-2 p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-zinc-500 uppercase">Tamamlandı</p>
                <p className="mt-1 font-display text-2xl font-extrabold text-[#18181B]">
                  {stats.completed} / {stats.total}
                </p>
              </div>
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <CheckCircle2 className="h-5 w-5" />
              </div>
            </div>
            <div
              role="progressbar"
              aria-valuenow={stats.percent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Layihə tamamlanma faizi"
              className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-100"
            >
              <div
                className="h-full rounded-full bg-emerald-600 transition-all"
                style={{ width: `${stats.percent}%` }}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters Panel */}
      <Card className="border-zinc-200/90">
        <CardContent className="space-y-4 p-4">
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-12">
            {/* Search */}
            <div className="relative xl:col-span-4">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Layihə, mövzu və ya texnologiya axtar..."
                aria-label="Layihə axtarışı"
                data-testid="projects-search-input"
                className="h-10 w-full rounded-xl border border-zinc-200 bg-[#FAFAF9] pr-3 pl-9 text-sm text-[#18181B] placeholder:text-zinc-400 focus:border-[#4338CA] focus:bg-white focus:ring-2 focus:ring-[#4338CA]/20 focus:outline-none"
              />
            </div>

            {/* Language */}
            <div className="xl:col-span-3">
              <select
                aria-label="Proqramlaşdırma dili filtri"
                value={language}
                onChange={(e) => setLanguage(e.target.value as ProjectLanguage | 'all')}
                data-testid="projects-language-filter"
                className="h-10 w-full rounded-xl border border-zinc-200 bg-white px-3 text-sm font-medium text-[#18181B] focus:border-[#4338CA] focus:ring-2 focus:ring-[#4338CA]/20 focus:outline-none"
              >
                <option value="all">Bütün dillər</option>
                <option value="python">Python</option>
                <option value="sql">SQL</option>
                <option value="python_sql">Python + SQL</option>
              </select>
            </div>

            {/* Topic */}
            <div className="xl:col-span-3">
              <select
                aria-label="Mövzu filtri"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                data-testid="projects-topic-filter"
                className="h-10 w-full rounded-xl border border-zinc-200 bg-white px-3 text-sm font-medium text-[#18181B] focus:border-[#4338CA] focus:ring-2 focus:ring-[#4338CA]/20 focus:outline-none"
              >
                <option value="all">Bütün mövzular</option>
                {allTopics.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            {/* Status */}
            <div className="xl:col-span-2">
              <select
                aria-label="Status filtri"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as ProjectStatus | 'all')}
                data-testid="projects-status-filter"
                className="h-10 w-full rounded-xl border border-zinc-200 bg-white px-3 text-sm font-medium text-[#18181B] focus:border-[#4338CA] focus:ring-2 focus:ring-[#4338CA]/20 focus:outline-none"
              >
                <option value="all">Bütün statuslar</option>
                <option value="not_started">Başlanmayıb</option>
                <option value="in_progress">Davam edir</option>
                <option value="submitted">Göndərilib</option>
                <option value="needs_revision">Düzəliş tələb olunur</option>
                <option value="completed">Tamamlanıb</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div
              role="group"
              aria-label="Çətinlik səviyyəsi filtri"
              className="flex flex-wrap items-center gap-1.5"
            >
              {(
                [
                  { key: 'all', label: 'Hamısı (24)' },
                  { key: 'beginner', label: 'Başlanğıc (8)' },
                  { key: 'intermediate', label: 'Orta (8)' },
                  { key: 'advanced', label: 'İrəli (8)' },
                ] as const
              ).map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setDifficulty(item.key)}
                  data-testid={`projects-difficulty-${item.key}`}
                  aria-pressed={difficulty === item.key}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                    difficulty === item.key
                      ? 'bg-[#18181B] text-white'
                      : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 text-xs text-zinc-500">
              <Filter className="h-3.5 w-3.5" />
              <span data-testid="projects-result-count">
                {filteredProjects.length} layihə göstərilir
              </span>
              {hasActiveFilters && (
                <Button type="button" variant="ghost" size="sm" onClick={resetFilters}>
                  Sıfırla
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Catalog Grid */}
      {filteredProjects.length === 0 ? (
        <EmptyState
          icon={<FolderKanban className="h-6 w-6" />}
          title="Seçilmiş filtrlərə uyğun layihə tapılmadı"
          description="Axtarış sözünü və ya çətinlik/dil filtrlərini dəyişərək bütün 24 layihəyə baxa bilərsiniz."
          action={
            <Button type="button" variant="outline" onClick={resetFilters}>
              Bütün layihələri göstər
            </Button>
          }
        />
      ) : (
        <div
          className="grid gap-4 md:grid-cols-2 xl:grid-cols-3"
          data-testid="projects-catalog-grid"
        >
          {filteredProjects.map((project) => {
            const prog = progressMap[project.slug];
            const status: ProjectStatus = prog?.status ?? 'not_started';
            const ctaLabel =
              status === 'completed'
                ? 'Yenidən bax'
                : status === 'needs_revision'
                  ? 'Rəyə bax və düzəlt'
                  : status === 'submitted'
                    ? 'Təslimə bax'
                    : status === 'in_progress'
                      ? 'Davam et'
                      : 'Layihəyə başla';

            return (
              <Card
                key={project.id}
                data-testid={`project-card-${project.slug}`}
                className="flex flex-col justify-between border-zinc-200/90 transition-shadow hover:shadow-md"
              >
                <CardHeader className="space-y-2.5 pb-3">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[11px] font-bold text-zinc-600">
                        #{String(project.order).padStart(2, '0')}
                      </span>
                      <Badge variant={DIFFICULTY_BADGE_VARIANT[project.difficulty]}>
                        {PROJECT_DIFFICULTY_LABELS[project.difficulty]}
                      </Badge>
                      <Badge variant="brand">{PROJECT_LANGUAGE_LABELS[project.language]}</Badge>
                    </div>
                    <Badge
                      variant={STATUS_BADGE_VARIANT[status]}
                      data-testid={`project-status-${project.slug}`}
                    >
                      {PROJECT_STATUS_LABELS[status]}
                    </Badge>
                  </div>

                  <CardTitle as="h2" className="text-base leading-snug text-[#18181B]">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="line-clamp-3 text-xs leading-relaxed">
                    {project.shortDescription}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-4 pt-0">
                  <div className="flex flex-wrap gap-1.5">
                    {project.topics.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg bg-[#FAFAF9] px-2 py-0.5 text-[11px] font-medium text-zinc-600 ring-1 ring-zinc-200/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-100 pt-3 text-[11px] text-zinc-500">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      ~{project.estimatedHours} saat
                    </span>
                    <span className="font-medium text-zinc-600">
                      {PROJECT_VALIDATION_LABELS[project.validationMode]}
                    </span>
                  </div>

                  {prog?.verificationSource && prog.verificationSource !== 'none' && (
                    <div className="text-[11px]">
                      <Badge
                        variant={
                          prog.verificationSource === 'teacher_approved'
                            ? 'success'
                            : prog.verificationSource === 'server_sql_verified'
                              ? 'brand'
                              : 'amber'
                        }
                      >
                        {PROJECT_VERIFICATION_LABELS[prog.verificationSource]}
                      </Badge>
                    </div>
                  )}

                  {prog?.status === 'needs_revision' && prog.teacherFeedback && (
                    <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50/70 p-2.5 text-[11px] text-rose-900">
                      <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-600" />
                      <p className="line-clamp-2">
                        <span className="font-semibold">Müəllim rəyi:</span> {prog.teacherFeedback}
                      </p>
                    </div>
                  )}

                  {prog && (prog.totalTests > 0 || prog.checkedSteps.length > 0) && (
                    <div className="flex flex-wrap items-center gap-2 text-[11px] text-zinc-600">
                      {prog.totalTests > 0 && (
                        <span className="rounded-md bg-zinc-100 px-2 py-0.5 font-semibold">
                          Test: {prog.passedTests}/{prog.totalTests}
                        </span>
                      )}
                      {prog.checkedSteps.length > 0 && (
                        <span className="rounded-md bg-zinc-100 px-2 py-0.5 font-semibold">
                          Addım: {prog.checkedSteps.length}/{project.steps.length}
                        </span>
                      )}
                    </div>
                  )}

                  <ButtonLink
                    to={`/dashboard/projects/${project.slug}`}
                    variant={status === 'not_started' ? 'primary' : 'outline'}
                    size="sm"
                    className="w-full"
                    data-testid={`open-project-${project.slug}`}
                  >
                    {ctaLabel}
                  </ButtonLink>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
