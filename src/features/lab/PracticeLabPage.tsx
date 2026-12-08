import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Database, ShieldCheck, Terminal } from 'lucide-react';
import { Badge } from '@/components/ui';
import { useAuth } from '@/app/AuthContext';
import { useRegisterWhatsAppSupportContext } from '@/app/WhatsAppSupportContext';
import { SQL_DATASETS, type SqlDatasetId } from '@/features/sql-runner/sqlDatasets';
import { PythonSandboxPanel } from './PythonSandboxPanel';
import { SqlPlaygroundPanel } from './SqlPlaygroundPanel';

export type LabTab = 'python' | 'sql';

export interface LabNavigationState {
  tab?: LabTab;
  code?: string;
  stdin?: string;
  sql?: string;
  datasetId?: SqlDatasetId;
  exerciseId?: string;
  title?: string;
  courseTitle?: string;
  lessonTitle?: string;
}

function parseDatasetParam(raw: string | null | undefined): SqlDatasetId | undefined {
  if (!raw) return undefined;
  return SQL_DATASETS.some((d) => d.id === raw) ? (raw as SqlDatasetId) : undefined;
}

export function PracticeLabPage() {
  const { user } = useAuth();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const navState = (location.state ?? null) as LabNavigationState | null;

  const queryTab = searchParams.get('tab');
  const activeTab: LabTab =
    queryTab === 'sql' || (!queryTab && navState?.tab === 'sql') ? 'sql' : 'python';

  const initialDatasetId =
    parseDatasetParam(searchParams.get('dataset')) ?? navState?.datasetId ?? undefined;
  const initialExerciseId = searchParams.get('exercise') ?? navState?.exerciseId ?? undefined;

  const activeCourseTitle =
    navState?.courseTitle ||
    (activeTab === 'sql' ? 'SQL və Verilənlər Bazası' : 'Python Proqramlaşdırma');
  const activeLessonTitle =
    navState?.lessonTitle ||
    (activeTab === 'sql'
      ? 'Praktika Laboratoriyası (SQL Playground)'
      : 'Praktika Laboratoriyası (Python Sandbox)');

  useRegisterWhatsAppSupportContext(activeCourseTitle, activeLessonTitle);

  const pythonStorageKey = user?.profile.id
    ? `kodera_python_sandbox_draft:${user.profile.id}`
    : undefined;
  const sqlStorageKey = user?.profile.id
    ? `kodera_sql_playground_draft:${user.profile.id}`
    : undefined;

  const handleSelectTab = (nextTab: LabTab) => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('tab', nextTab);
    if (nextTab === 'python') {
      nextParams.delete('dataset');
      nextParams.delete('exercise');
    }
    setSearchParams(nextParams, { replace: true });
  };

  return (
    <div className="space-y-6" data-testid="practice-lab-page">
      <div className="flex flex-col justify-between gap-4 border-b border-zinc-200 pb-5 sm:flex-row sm:items-end">
        <div className="min-w-0 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="brand">
              {activeTab === 'sql' ? (
                <>
                  <Database className="h-3 w-3" />
                  SQL Playground
                </>
              ) : (
                <>
                  <Terminal className="h-3 w-3" />
                  Python Sandbox
                </>
              )}
            </Badge>
            <Badge variant="success">
              <ShieldCheck className="h-3 w-3" />
              Brauzerdə izolyasiya olunmuş icra
            </Badge>
          </div>
          <h1 className="font-display text-2xl font-extrabold text-[#18181B] sm:text-3xl">
            Praktika Laboratoriyası
          </h1>
          <p className="max-w-3xl text-sm leading-relaxed text-zinc-600">
            {activeTab === 'sql'
              ? 'Uydurma tədris verilənlər bazaları üzərində SELECT, JOIN, GROUP BY və DML sorğularını təhlükəsiz brauzer SQLite mühitində sınaqdan keçirin.'
              : 'Python kodlarınızı birbaşa brauzerdə yazın, input() məlumatları ilə sınaqdan keçirin və dərhal nəticə alın. Bütün icra prosesi öz cihazınızda işləyir.'}
          </p>
          {navState?.title && (
            <p className="text-xs font-medium text-[#4338CA]">
              Yüklənmiş tapşırıq: <span className="font-bold">{navState.title}</span>
              {navState.lessonTitle ? ` (${navState.lessonTitle})` : ''}
            </p>
          )}
        </div>

        <Link
          to="/dashboard/courses"
          className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#4338CA] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Kurslarıma qayıt
        </Link>
      </div>

      {/* Primary Lab Environment Switcher: Python Sandbox | SQL Playground */}
      <div
        role="tablist"
        aria-label="Praktika Laboratoriyası mühitləri"
        className="inline-flex flex-wrap gap-2 rounded-2xl border border-zinc-200 bg-white p-1.5 shadow-2xs"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'python'}
          onClick={() => handleSelectTab('python')}
          data-testid="lab-tab-python"
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
            activeTab === 'python'
              ? 'bg-[#18181B] text-white shadow-xs'
              : 'text-zinc-700 hover:bg-zinc-100 hover:text-[#18181B]'
          }`}
        >
          <Terminal className="h-4 w-4 text-[#F59E0B]" />
          Python Laboratoriyası
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'sql'}
          onClick={() => handleSelectTab('sql')}
          data-testid="lab-tab-sql"
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
            activeTab === 'sql'
              ? 'bg-[#18181B] text-white shadow-xs'
              : 'text-zinc-700 hover:bg-zinc-100 hover:text-[#18181B]'
          }`}
        >
          <Database className="h-4 w-4 text-[#F59E0B]" />
          SQL Playground
        </button>
      </div>

      {activeTab === 'sql' ? (
        <SqlPlaygroundPanel
          initialSql={navState?.sql}
          initialDatasetId={initialDatasetId}
          initialExerciseId={initialExerciseId}
          initialTitle={navState?.title}
          courseTitle={activeCourseTitle}
          lessonTitle={activeLessonTitle}
          storageKey={sqlStorageKey}
        />
      ) : (
        <PythonSandboxPanel
          initialCode={navState?.code}
          initialStdin={navState?.stdin}
          initialTitle={navState?.title}
          courseTitle={activeCourseTitle}
          lessonTitle={activeLessonTitle}
          storageKey={pythonStorageKey}
        />
      )}
    </div>
  );
}
