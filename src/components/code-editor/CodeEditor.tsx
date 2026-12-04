import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Check, Copy, RotateCcw, Wand2 } from 'lucide-react';
import { EditorState, Prec, type Extension } from '@codemirror/state';
import {
  EditorView,
  highlightActiveLine,
  highlightActiveLineGutter,
  keymap,
  lineNumbers,
  placeholder as cmPlaceholder,
} from '@codemirror/view';
import {
  defaultKeymap,
  history,
  historyKeymap,
  indentLess,
  indentMore,
} from '@codemirror/commands';
import {
  bracketMatching,
  HighlightStyle,
  indentOnInput,
  indentUnit,
  syntaxHighlighting,
} from '@codemirror/language';
import { closeBrackets, closeBracketsKeymap } from '@codemirror/autocomplete';
import { python } from '@codemirror/lang-python';
import { sql, SQLite } from '@codemirror/lang-sql';
import { tags as t } from '@lezer/highlight';
import { cn } from '@/lib/cn';
import { formatCodeByLanguage } from './codeFormatter';

export type CodeEditorLanguage = 'python' | 'sql';

export interface CodeEditorProps {
  id?: string;
  value: string;
  onChange: (next: string) => void;
  language?: CodeEditorLanguage;
  ariaLabel: string;
  filename?: string;
  placeholder?: string;
  minHeight?: string;
  maxHeight?: string;
  readOnly?: boolean;
  showToolbar?: boolean;
  onRun?: () => void;
  onReset?: () => void;
  className?: string;
  testId?: string;
}

const koderaHighlightStyle = HighlightStyle.define([
  { tag: [t.keyword, t.controlKeyword, t.operatorKeyword], color: '#A5B4FC', fontWeight: '600' },
  { tag: [t.definitionKeyword, t.moduleKeyword], color: '#C4B5FD', fontWeight: '600' },
  { tag: [t.string, t.special(t.string)], color: '#6EE7B7' },
  { tag: [t.number, t.bool, t.null, t.atom], color: '#FCD34D' },
  { tag: [t.comment, t.lineComment, t.blockComment], color: '#71717A', fontStyle: 'italic' },
  { tag: [t.function(t.variableName), t.function(t.propertyName)], color: '#7DD3FC' },
  { tag: [t.className, t.typeName, t.definition(t.typeName)], color: '#FDBA74' },
  { tag: [t.variableName], color: '#F4F4F5' },
  { tag: [t.propertyName, t.attributeName], color: '#E4E4E7' },
  { tag: [t.operator, t.punctuation, t.bracket], color: '#D4D4D8' },
  { tag: [t.invalid], color: '#FCA5A5', textDecoration: 'underline' },
]);

const koderaEditorTheme = EditorView.theme(
  {
    '&': {
      backgroundColor: '#18181B',
      color: '#F4F4F5',
      fontSize: '13.5px',
      fontFamily:
        'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
    },
    '.cm-scroller': {
      overflow: 'auto',
      lineHeight: '1.65',
    },
    '.cm-content': {
      caretColor: '#F59E0B',
      padding: '12px 10px',
    },
    '.cm-gutters': {
      backgroundColor: '#131316',
      color: '#71717A',
      borderRight: '1px solid #27272A',
      userSelect: 'none',
    },
    '.cm-gutterElement': {
      padding: '0 10px 0 12px',
      minWidth: '38px',
    },
    '.cm-activeLine': {
      backgroundColor: 'rgba(67, 56, 202, 0.14)',
    },
    '.cm-activeLineGutter': {
      backgroundColor: 'rgba(67, 56, 202, 0.22)',
      color: '#E4E4E7',
    },
    '.cm-selectionBackground, ::selection': {
      backgroundColor: 'rgba(67, 56, 202, 0.45) !important',
    },
    '&.cm-focused': {
      outline: 'none',
    },
    '&.cm-focused .cm-cursor': {
      borderLeftColor: '#F59E0B',
      borderLeftWidth: '2px',
    },
    '.cm-matchingBracket': {
      backgroundColor: 'rgba(245, 158, 11, 0.28)',
      outline: '1px solid rgba(245, 158, 11, 0.6)',
    },
    '.cm-placeholder': {
      color: '#71717A',
    },
  },
  { dark: true },
);

/**
 * CodeMirror 6 requires DOM Range measurement APIs (getClientRects) present in all real browsers.
 * Headless jsdom environments without layout measurement gracefully degrade to an accessible textarea.
 */
function supportsCodeMirrorLayout(): boolean {
  if (typeof window === 'undefined' || typeof Range === 'undefined') return false;
  return typeof Range.prototype.getClientRects === 'function';
}

export function CodeEditor({
  id,
  value,
  onChange,
  language = 'python',
  ariaLabel,
  filename,
  placeholder,
  minHeight = '180px',
  maxHeight = '420px',
  readOnly = false,
  showToolbar = true,
  onRun,
  onReset,
  className,
  testId,
}: CodeEditorProps) {
  const canUseCodeMirror = supportsCodeMirrorLayout();
  const hostRef = useRef<HTMLDivElement | null>(null);
  const viewRef = useRef<EditorView | null>(null);
  const onChangeRef = useRef(onChange);
  const onRunRef = useRef(onRun);
  const escapeTabRef = useRef(false);
  const isInternalSyncRef = useRef(false);

  const [copied, setCopied] = useState(false);
  const [formatted, setFormatted] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  onChangeRef.current = onChange;
  onRunRef.current = onRun;

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!canUseCodeMirror || !hostRef.current) return;

    const langExt: Extension = language === 'sql' ? sql({ dialect: SQLite }) : python();

    const customKeys = Prec.highest(
      keymap.of([
        {
          key: 'Mod-Enter',
          run: () => {
            if (onRunRef.current) {
              onRunRef.current();
              return true;
            }
            return false;
          },
        },
        {
          key: 'Escape',
          run: () => {
            escapeTabRef.current = true;
            return false;
          },
        },
        {
          key: 'Tab',
          run: (view) => {
            if (escapeTabRef.current) {
              escapeTabRef.current = false;
              return false;
            }
            return indentMore(view);
          },
          shift: (view) => {
            if (escapeTabRef.current) {
              escapeTabRef.current = false;
              return false;
            }
            return indentLess(view);
          },
        },
      ]),
    );

    const contentAttrs: Record<string, string> = {
      'aria-label': ariaLabel,
      'aria-multiline': 'true',
      spellcheck: 'false',
      autocorrect: 'off',
      autocapitalize: 'off',
      'data-editor-engine': 'codemirror',
    };
    if (id) contentAttrs.id = id;
    if (testId) contentAttrs['data-testid'] = testId;

    const extensions: Extension[] = [
      lineNumbers(),
      highlightActiveLine(),
      highlightActiveLineGutter(),
      history(),
      indentUnit.of('    '),
      indentOnInput(),
      bracketMatching(),
      closeBrackets(),
      langExt,
      koderaEditorTheme,
      syntaxHighlighting(koderaHighlightStyle),
      customKeys,
      keymap.of([...closeBracketsKeymap, ...defaultKeymap, ...historyKeymap]),
      EditorState.tabSize.of(4),
      EditorState.readOnly.of(readOnly),
      EditorView.editable.of(!readOnly),
      EditorView.contentAttributes.of(contentAttrs),
      EditorView.theme({
        '.cm-scroller': {
          minHeight,
          maxHeight,
        },
      }),
      EditorView.updateListener.of((update) => {
        if (!update.docChanged) return;
        escapeTabRef.current = false;
        isInternalSyncRef.current = true;
        onChangeRef.current(update.state.doc.toString());
        isInternalSyncRef.current = false;
      }),
    ];

    if (placeholder) {
      extensions.push(cmPlaceholder(placeholder));
    }

    const view = new EditorView({
      state: EditorState.create({
        doc: value,
        extensions,
      }),
      parent: hostRef.current,
    });
    viewRef.current = view;

    return () => {
      view.destroy();
      viewRef.current = null;
    };
    // Intentionally recreate editor instance only when language/mode/accessibility config changes;
    // external value updates are synced incrementally below without losing cursor state.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [canUseCodeMirror, language, readOnly, ariaLabel, id, testId, minHeight, maxHeight, placeholder]);

  useEffect(() => {
    const view = viewRef.current;
    if (!view || isInternalSyncRef.current) return;
    const currentDoc = view.state.doc.toString();
    if (currentDoc !== value) {
      view.dispatch({
        changes: { from: 0, to: currentDoc.length, insert: value },
      });
    }
  }, [value]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  const handleFormat = () => {
    if (readOnly) return;
    const next = formatCodeByLanguage(value, language);
    if (next !== value) {
      onChange(next);
    }
    setFormatted(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setFormatted(false), 1400);
  };

  const handleFallbackKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey) && onRun) {
      e.preventDefault();
      onRun();
      return;
    }
    if (e.key === 'Escape') {
      escapeTabRef.current = true;
      return;
    }
    if (
      e.key === 'Tab' &&
      !e.shiftKey &&
      !e.ctrlKey &&
      !e.altKey &&
      !e.metaKey &&
      !escapeTabRef.current
    ) {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const next = `${target.value.slice(0, start)}    ${target.value.slice(end)}`;
      onChange(next);
      requestAnimationFrame(() => {
        target.selectionStart = start + 4;
        target.selectionEnd = start + 4;
      });
      return;
    }
    escapeTabRef.current = false;
  };

  const defaultFilename = language === 'sql' ? 'query.sql' : 'main.py';

  return (
    <div
      className={cn(
        'min-w-0 overflow-hidden rounded-xl border border-zinc-800 bg-[#18181B] shadow-xs focus-within:border-[#4338CA] focus-within:ring-2 focus-within:ring-[#4338CA]/30',
        className,
      )}
    >
      {showToolbar && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 bg-zinc-900/95 px-3 py-2 text-xs">
          <div className="flex min-w-0 items-center gap-2">
            <span className="shrink-0 rounded-md bg-[#4338CA]/30 px-2 py-0.5 font-mono text-[11px] font-bold text-indigo-200 uppercase">
              {language}
            </span>
            <span className="truncate font-mono text-zinc-300">{filename || defaultFilename}</span>
          </div>

          <div className="flex flex-wrap items-center gap-1">
            {!readOnly && (
              <button
                type="button"
                onClick={handleFormat}
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-white"
              >
                {formatted ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    Formatlandı
                  </>
                ) : (
                  <>
                    <Wand2 className="h-3.5 w-3.5 text-[#F59E0B]" />
                    Formatla
                  </>
                )}
              </button>
            )}
            <button
              type="button"
              onClick={() => void handleCopy()}
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-white"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  Kopyalandı
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Kopyala
                </>
              )}
            </button>
            {onReset && !readOnly && (
              <button
                type="button"
                onClick={onReset}
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Sıfırla
              </button>
            )}
          </div>
        </div>
      )}

      {canUseCodeMirror ? (
        <div ref={hostRef} className="min-w-0 text-left" />
      ) : (
        <textarea
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleFallbackKeyDown}
          rows={8}
          readOnly={readOnly}
          spellCheck={false}
          placeholder={placeholder}
          aria-label={ariaLabel}
          data-testid={testId}
          data-editor-engine="textarea-fallback"
          className="block w-full resize-y bg-[#18181B] p-4 font-mono text-sm leading-relaxed text-zinc-100 focus:outline-none"
          style={{ minHeight }}
        />
      )}
    </div>
  );
}
