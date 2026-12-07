/**
 * Không gian làm bài tập & chấm code tự động (F3, F4, F5, F6):
 * - Cột trái: Đề bài Markdown, giới hạn thời gian/bộ nhớ và các Ví dụ mẫu (Sample Tests).
 * - Cột phải: Monaco Editor (C++ 14 / Python 3.12 / Java 21) tự động lưu nháp theo từng bài & ngôn ngữ.
 * - Luồng Run (`POST /api/run`): Chạy thử với custom stdin, trả kết quả ngay không lưu DB.
 * - Luồng Submit (`POST /api/submissions` + polling `GET /api/submissions/{id}` mỗi 1 giây):
 *   Cập nhật trạng thái `Pending -> Judging -> Done`, hiển thị kết quả từng test case và mở nút học bài kế tiếp khi đạt AC.
 */
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  Clock,
  Copy,
  Cpu,
  History,
  Maximize2,
  Minimize2,
  Play,
  RotateCcw,
  Send,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { apiClient, isMockMode } from '@/api/client';
import { STARTER_CODE } from '@/api/seedData';
import { useAuth } from '@/context/AuthContext';
import { CodeEditor } from '@/components/CodeEditor';
import { MarkdownRenderer } from '@/components/MarkdownRenderer';
import {
  Button,
  Card,
  DifficultyBadge,
  Select,
  Textarea,
  VerdictBadge,
} from '@/components/ui/primitives';
import type { ProgrammingLanguage, RunCodeResponse } from '@/types/api';

const LANG_OPTIONS: Array<{ value: ProgrammingLanguage; label: string; monaco: string }> = [
  { value: 'cpp', label: 'C++ 14 (GCC 14)', monaco: 'cpp' },
  { value: 'python', label: 'Python 3.12', monaco: 'python' },
  { value: 'java', label: 'Java 21 (Temurin)', monaco: 'java' },
];

export function ProblemDetailPage() {
  const { code = '' } = useParams();
  const [searchParams] = useSearchParams();
  const lessonParam = searchParams.get('lesson');

  const { user } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [language, setLanguage] = useState<ProgrammingLanguage>('cpp');
  const [sourceCode, setSourceCode] = useState<string>(STARTER_CODE.cpp);
  const [customInput, setCustomInput] = useState<string>('');
  const [consoleTab, setConsoleTab] = useState<'run' | 'verdict'>('run');
  const [runResult, setRunResult] = useState<RunCodeResponse | null>(null);
  const [activeSubmissionId, setActiveSubmissionId] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [editorExpanded, setEditorExpanded] = useState<boolean>(false);

  const { data: problem, isLoading, error } = useQuery({
    queryKey: ['problem', code, lessonParam],
    queryFn: () => apiClient.getProblemByCode(code, lessonParam),
    enabled: Boolean(code),
  });

  // Load saved code draft per problem + language
  useEffect(() => {
    if (!code) return;
    setActiveSubmissionId(null);
    setRunResult(null);
    const draftKey = `codeforge_draft_${code.toUpperCase()}_${language}`;
    const saved = localStorage.getItem(draftKey);
    if (saved !== null) {
      setSourceCode(saved);
    } else if (code.toUpperCase() === 'HELLO') {
      setSourceCode(
        language === 'cpp'
          ? `#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Hello, CodeForge!\\n";\n    return 0;\n}\n`
          : language === 'python'
          ? `print("Hello, CodeForge!")\n`
          : `public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, CodeForge!");\n    }\n}\n`
      );
    } else {
      setSourceCode(STARTER_CODE[language]);
    }
  }, [code, language]);

  // Populate first sample test into Run input
  useEffect(() => {
    if (problem?.sampleTestCases?.length) {
      setCustomInput(problem.sampleTestCases[0].input);
    }
  }, [problem?.id]);

  const handleCodeChange = (val?: string) => {
    const next = val ?? '';
    setSourceCode(next);
    if (code) {
      localStorage.setItem(`codeforge_draft_${code.toUpperCase()}_${language}`, next);
    }
  };

  // Poll submission every 1 second until Status === 'Done' (F6)
  const { data: submissionDetail } = useQuery({
    queryKey: ['submission', activeSubmissionId],
    queryFn: () => apiClient.getSubmissionById(activeSubmissionId!),
    enabled: Boolean(activeSubmissionId),
    refetchInterval: (query) => {
      const st = query.state.data?.status;
      return st && st !== 'Done' ? 1000 : false;
    },
  });

  useEffect(() => {
    if (submissionDetail?.status === 'Done') {
      queryClient.invalidateQueries({ queryKey: ['problem', code] });
      queryClient.invalidateQueries({ queryKey: ['problems'] });
      queryClient.invalidateQueries({ queryKey: ['courses'] });
      queryClient.invalidateQueries({ queryKey: ['course'] });
      queryClient.invalidateQueries({ queryKey: ['lesson'] });
      queryClient.invalidateQueries({ queryKey: ['leaderboard'] });
      queryClient.invalidateQueries({ queryKey: ['submissions'] });
      queryClient.invalidateQueries({ queryKey: ['my-profile'] });
    }
  }, [submissionDetail?.status, code, queryClient]);

  const runMutation = useMutation({
    mutationFn: () =>
      apiClient.runCode({
        language,
        sourceCode,
        input: customInput,
        problemCode: problem?.code,
      }),
    onMutate: () => {
      setActionError(null);
      setConsoleTab('run');
    },
    onSuccess: (res) => {
      setRunResult(res);
    },
    onError: (err) => {
      setActionError(err instanceof Error ? err.message : 'Lỗi khi chạy thử code.');
    },
  });

  const submitMutation = useMutation({
    mutationFn: () =>
      apiClient.createSubmission({
        problemId: problem!.id,
        language,
        sourceCode,
      }),
    onMutate: () => {
      setActionError(null);
      setConsoleTab('verdict');
    },
    onSuccess: (res) => {
      setActiveSubmissionId(res.id);
    },
    onError: (err) => {
      setActionError(err instanceof Error ? err.message : 'Lỗi khi nộp bài.');
    },
  });

  const ensureLoggedIn = (): boolean => {
    if (!user) {
      navigate('/login', { state: { from: `/problems/${code}${lessonParam ? `?lesson=${lessonParam}` : ''}` } });
      return false;
    }
    return true;
  };

  // Keyboard shortcuts: Ctrl+Enter = Run, Ctrl+Shift+Enter = Submit
  useEffect(() => {
    if (!problem) return;
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        if (!ensureLoggedIn()) return;
        if (e.shiftKey) {
          if (!submitMutation.isPending) submitMutation.mutate();
        } else {
          if (!runMutation.isPending) runMutation.mutate();
        }
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  });

  if (isLoading) {
    return <div className="py-16 text-center text-sm text-slate-500">Đang tải đề bài...</div>;
  }

  if (error || !problem) {
    return (
      <div className="max-w-xl mx-auto my-16 px-4 text-center space-y-4">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Không mở được bài tập</h2>
        <p className="text-sm text-slate-500">
          {error instanceof Error ? error.message : 'Bài tập không tồn tại.'}
        </p>
        <Link to="/problems">
          <Button variant="outline">Quay lại kho bài tập</Button>
        </Link>
      </div>
    );
  }

  const monacoLang = LANG_OPTIONS.find((l) => l.value === language)?.monaco ?? 'cpp';
  const isJudging =
    submitMutation.isPending ||
    (Boolean(activeSubmissionId) && submissionDetail?.status !== 'Done');

  const ctx = problem.linkedLessonContext;
  const isProblemOrLessonDone =
    problem.isSolved ||
    Boolean(ctx?.isLessonCompleted) ||
    (submissionDetail?.status === 'Done' && submissionDetail?.verdict === 'AC');

  return (
    <div className="max-w-[1600px] mx-auto px-3 sm:px-6 py-4 space-y-3">
      {/* Course Learning Context Bar (Seamless Lesson <-> Problem <-> Next Lesson Navigation) */}
      {ctx && (
        <Card className="px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 bg-indigo-50/60 dark:bg-slate-900 border-indigo-200/80 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <Link
              to={`/courses/${ctx.courseSlug}`}
              className="inline-flex items-center gap-1 font-semibold text-indigo-700 dark:text-indigo-300 hover:underline"
            >
              <BookOpen className="w-3.5 h-3.5" />
              {ctx.courseTitle}
            </Link>
            <span className="text-slate-300 dark:text-slate-700">/</span>
            <Link
              to={`/lessons/${ctx.lessonId}`}
              className="inline-flex items-center gap-1 font-medium text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Quay về {ctx.lessonTitle} ({ctx.lessonPosition}/{ctx.totalCourseLessons})
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {ctx.prevLessonId && (
              <Link to={`/lessons/${ctx.prevLessonId}`}>
                <Button variant="ghost" size="sm" title={`Bài trước: ${ctx.prevLessonTitle}`}>
                  <ChevronLeft className="w-3.5 h-3.5" />
                  Bài trước
                </Button>
              </Link>
            )}

            <Link to={`/lessons/${ctx.lessonId}`}>
              <Button variant="outline" size="sm">
                Đọc lại lý thuyết
              </Button>
            </Link>

            {ctx.nextLessonId ? (
              isProblemOrLessonDone ? (
                <Link to={`/lessons/${ctx.nextLessonId}`}>
                  <Button variant="success" size="sm">
                    Tiếp tục: {ctx.nextLessonTitle}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Button>
                </Link>
              ) : (
                <span className="hidden xl:inline-flex items-center px-2.5 py-1 rounded-lg bg-white/80 dark:bg-slate-800 text-[11px] text-slate-500 border border-slate-200 dark:border-slate-700">
                  Nộp đạt <b>&nbsp;AC&nbsp;</b> để mở tiếp: {ctx.nextLessonTitle}
                </span>
              )
            ) : (
              isProblemOrLessonDone && (
                <Link to={`/courses/${ctx.courseSlug}`}>
                  <Button variant="success" size="sm">
                    <Sparkles className="w-3.5 h-3.5" />
                    Tổng kết khóa học
                  </Button>
                </Link>
              )
            )}
          </div>
        </Card>
      )}

      <div className="grid lg:grid-cols-12 gap-4 items-start">
        {/* LEFT PANE: Problem Statement & Sample Tests */}
        {!editorExpanded && (
          <Card className="lg:col-span-5 p-5 sm:p-6 lg:max-h-[calc(100vh-8.5rem)] lg:overflow-y-auto space-y-5">
            <div className="space-y-3 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Link
                    to="/problems"
                    className="text-xs font-medium text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400"
                  >
                    ← Kho bài tập
                  </Link>
                  <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300">
                    #{problem.code}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {problem.isSolved && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="w-4 h-4" /> Đã giải (AC)
                    </span>
                  )}
                  <DifficultyBadge difficulty={problem.difficulty} />
                </div>
              </div>

              <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">{problem.title}</h1>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1 font-mono">
                  <Clock className="w-3.5 h-3.5 text-indigo-500" />
                  Giới hạn thời gian: <b>{problem.timeLimitMs} ms</b>
                </span>
                <span className="inline-flex items-center gap-1 font-mono">
                  <Cpu className="w-3.5 h-3.5 text-emerald-500" />
                  Bộ nhớ: <b>{Math.round(problem.memoryLimitKb / 1024)} MB</b>
                </span>
                {user && (
                  <Link
                    to={`/submissions?problem=${problem.code}`}
                    className="inline-flex items-center gap-1 text-indigo-600 dark:text-indigo-400 font-medium hover:underline"
                  >
                    <History className="w-3.5 h-3.5" /> Lịch sử nộp bài này
                  </Link>
                )}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {problem.tags.map((tg) => (
                  <span
                    key={tg}
                    className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs"
                  >
                    {tg}
                  </span>
                ))}
              </div>
            </div>

            <MarkdownRenderer content={problem.statementMarkdown} />

            {/* Sample Test Cases */}
            {problem.sampleTestCases.length > 0 && (
              <div className="space-y-4 pt-2 border-t border-slate-200 dark:border-slate-800">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                  Ví dụ mẫu (Sample Tests)
                </h3>
                {problem.sampleTestCases.map((tc, index) => (
                  <div
                    key={tc.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-3.5 space-y-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                        Ví dụ #{index + 1}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setCustomInput(tc.input);
                            setConsoleTab('run');
                          }}
                          className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
                        >
                          Đưa vào Run Input
                        </button>
                        <button
                          type="button"
                          onClick={() => navigator.clipboard.writeText(tc.input)}
                          className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-900 dark:hover:text-white"
                        >
                          <Copy className="w-3 h-3" /> Copy
                        </button>
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-2.5">
                      <div>
                        <div className="text-[11px] font-semibold uppercase text-slate-400 mb-1">Input</div>
                        <pre className="p-2.5 rounded-lg bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto min-h-[42px]">
                          {tc.input || '(Trống)'}
                        </pre>
                      </div>
                      <div>
                        <div className="text-[11px] font-semibold uppercase text-slate-400 mb-1">Output</div>
                        <pre className="p-2.5 rounded-lg bg-slate-900 text-emerald-300 font-mono text-xs overflow-x-auto min-h-[42px]">
                          {tc.expectedOutput}
                        </pre>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        )}

        {/* RIGHT PANE: Monaco Editor + Run / Submit Console */}
        <div className={editorExpanded ? 'lg:col-span-12 space-y-3' : 'lg:col-span-7 space-y-3'}>
          <Card className="overflow-hidden border-slate-300 dark:border-slate-800">
            {/* Editor Toolbar */}
            <div className="px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as ProgrammingLanguage)}
                  className="w-48 h-8 text-xs bg-slate-800 border-slate-700 text-slate-100"
                >
                  {LANG_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </Select>

                <button
                  type="button"
                  onClick={() => handleCodeChange(STARTER_CODE[language])}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs text-slate-300 hover:bg-slate-800"
                  title="Khôi phục code mẫu mặc định"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Code mẫu
                </button>

                <button
                  type="button"
                  onClick={() => setEditorExpanded((v) => !v)}
                  className="hidden lg:inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs text-slate-300 hover:bg-slate-800"
                  title={editorExpanded ? 'Hiện lại khung đề bài' : 'Mở rộng toàn màn hình khung code'}
                >
                  {editorExpanded ? (
                    <>
                      <Minimize2 className="w-3.5 h-3.5" /> Hiện đề bài
                    </>
                  ) : (
                    <>
                      <Maximize2 className="w-3.5 h-3.5" /> Mở rộng
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  title="Phím tắt: Ctrl + Enter"
                  disabled={runMutation.isPending || isJudging}
                  onClick={() => {
                    if (ensureLoggedIn()) runMutation.mutate();
                  }}
                  className="bg-slate-800 text-slate-100 hover:bg-slate-700"
                >
                  <Play className="w-3.5 h-3.5 text-emerald-400" />
                  {runMutation.isPending ? 'Đang chạy...' : 'Chạy thử (Run)'}
                </Button>

                <Button
                  variant="success"
                  size="sm"
                  title="Phím tắt: Ctrl + Shift + Enter"
                  disabled={isJudging}
                  onClick={() => {
                    if (ensureLoggedIn()) submitMutation.mutate();
                  }}
                >
                  <Send className="w-3.5 h-3.5" />
                  {isJudging ? 'Đang chấm...' : 'Nộp bài (Submit)'}
                </Button>
              </div>
            </div>

            {/* Monaco Editor (Always Dark IDE Style, 100% Offline Ready) */}
            <div className="h-[390px] bg-[#1e1e1e]">
              <CodeEditor
                language={monacoLang}
                value={sourceCode}
                onChange={handleCodeChange}
                fontSize={14}
              />
            </div>

            <div className="px-4 py-1.5 bg-slate-950 border-t border-slate-800 text-[11px] text-slate-400 flex flex-wrap items-center justify-between gap-2">
              {isMockMode() ? (
                <span>
                  Mẹo kiểm thử Mock Judge: thêm chú thích{' '}
                  <code className="text-amber-300">// @verdict:WA</code> (hoặc{' '}
                  <code className="text-amber-300">TLE</code>, <code className="text-amber-300">MLE</code>,{' '}
                  <code className="text-amber-300">RE</code>, <code className="text-amber-300">CE</code>) để mô phỏng mọi
                  trạng thái!
                </span>
              ) : (
                <span>Code tự động lưu nháp trên trình duyệt theo từng bài tập &amp; ngôn ngữ.</span>
              )}
              <span className="hidden sm:inline font-mono text-slate-500">
                Ctrl+Enter: Run · Ctrl+Shift+Enter: Submit
              </span>
            </div>
          </Card>

          {/* Console Output / Judging Verdict */}
          <Card className="overflow-hidden">
            <div className="px-4 py-2 bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setConsoleTab('run')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  consoleTab === 'run'
                    ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                <Terminal className="w-3.5 h-3.5" />
                Chạy thử với Input tùy chọn
              </button>
              <button
                type="button"
                onClick={() => setConsoleTab('verdict')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  consoleTab === 'verdict'
                    ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                Kết quả chấm bộ Test ẩn
                {submissionDetail && (
                  <span className="ml-1 px-1.5 py-0.2 rounded bg-indigo-100 dark:bg-indigo-950 text-[10px]">
                    {submissionDetail.status === 'Done'
                      ? submissionDetail.verdict
                      : submissionDetail.status}
                  </span>
                )}
              </button>
            </div>

            <div className="p-4 space-y-4">
              {actionError && (
                <div className="p-3 rounded-lg bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900 text-xs text-rose-700 dark:text-rose-300">
                  {actionError}
                </div>
              )}

              {consoleTab === 'run' ? (
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
                      Dữ liệu đầu vào (Custom Stdin)
                    </label>
                    <Textarea
                      rows={5}
                      className="font-mono text-xs"
                      placeholder="Nhập input chạy thử tại đây..."
                      value={customInput}
                      onChange={(e) => setCustomInput(e.target.value)}
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                        Kết quả chạy thử (Stdout / Compiler)
                      </span>
                      {runResult && (
                        <span className="text-[11px] font-mono text-slate-500">
                          {runResult.timeMs} ms · {runResult.memoryKb} KB
                        </span>
                      )}
                    </div>

                    {runMutation.isPending ? (
                      <div className="h-[116px] rounded-lg bg-slate-900 text-slate-300 p-3 text-xs font-mono flex items-center justify-center">
                        Đang khởi tạo container chạy thử...
                      </div>
                    ) : !runResult ? (
                      <div className="h-[116px] rounded-lg bg-slate-100 dark:bg-slate-950 border border-dashed border-slate-300 dark:border-slate-800 p-3 text-xs text-slate-400 flex items-center justify-center">
                        Bấm "Chạy thử (Run)" để kiểm tra output với input bên trái.
                      </div>
                    ) : runResult.compileOutput ? (
                      <pre className="min-h-[116px] p-3 rounded-lg bg-rose-950 text-rose-200 font-mono text-xs overflow-x-auto whitespace-pre-wrap">
                        {runResult.compileOutput}
                      </pre>
                    ) : (
                      <pre className="min-h-[116px] p-3 rounded-lg bg-slate-900 text-emerald-300 font-mono text-xs overflow-x-auto whitespace-pre-wrap">
                        {runResult.stderr ? `[STDERR]\n${runResult.stderr}` : runResult.stdout}
                      </pre>
                    )}
                  </div>
                </div>
              ) : !activeSubmissionId ? (
                <div className="py-8 text-center text-xs text-slate-500">
                  Chưa có lượt nộp bài nào trong phiên này. Bấm <b>Nộp bài (Submit)</b> để chấm toàn bộ test ẩn!
                </div>
              ) : !submissionDetail ? (
                <div className="py-8 text-center text-xs text-slate-500">Đang gửi bài nộp vào hàng đợi...</div>
              ) : (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <div className="flex items-center gap-3">
                      <VerdictBadge
                        status={submissionDetail.status}
                        verdict={submissionDetail.verdict}
                      />
                      {submissionDetail.status === 'Done' && (
                        <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                          Đạt {submissionDetail.passedCount}/{submissionDetail.totalCount} test cases
                        </span>
                      )}
                    </div>

                    {submissionDetail.status === 'Done' && (
                      <div className="text-xs font-mono text-slate-500">
                        Max Time: <b>{submissionDetail.maxTimeMs} ms</b> · Max RAM:{' '}
                        <b>{submissionDetail.maxMemoryKb} KB</b>
                      </div>
                    )}
                  </div>

                  {/* Post-AC Next Lesson Banner inside Course Flow */}
                  {submissionDetail.status === 'Done' && submissionDetail.verdict === 'AC' && ctx && (
                    <div className="p-4 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="space-y-0.5">
                        <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
                          <Sparkles className="w-4 h-4" />
                          Chúc mừng! Bạn đã hoàn thành "{ctx.lessonTitle}"
                        </div>
                        <p className="text-xs text-emerald-700/90 dark:text-emerald-400">
                          {ctx.nextLessonTitle
                            ? `Bài tiếp theo "${ctx.nextLessonTitle}" đã sẵn sàng để học!`
                            : 'Bạn đã hoàn thành bài học cuối cùng trong lộ trình này!'}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <Link to={`/lessons/${ctx.lessonId}`}>
                          <Button variant="outline" size="sm">
                            <ArrowLeft className="w-3.5 h-3.5" />
                            Quay về bài học
                          </Button>
                        </Link>
                        {ctx.nextLessonId ? (
                          <Link to={`/lessons/${ctx.nextLessonId}`}>
                            <Button variant="success" size="sm">
                              Học bài tiếp theo
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Button>
                          </Link>
                        ) : (
                          <Link to={`/courses/${ctx.courseSlug}`}>
                            <Button variant="success" size="sm">
                              Về trang khóa học
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Button>
                          </Link>
                        )}
                      </div>
                    </div>
                  )}

                  {submissionDetail.compileOutput && (
                    <div>
                      <div className="text-xs font-semibold text-rose-600 mb-1">Thông báo lỗi biên dịch (CE):</div>
                      <pre className="p-3 rounded-xl bg-slate-900 text-rose-300 font-mono text-xs overflow-x-auto whitespace-pre-wrap">
                        {submissionDetail.compileOutput}
                      </pre>
                    </div>
                  )}

                  {submissionDetail.testResults.length > 0 && (
                    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                      {submissionDetail.testResults.map((tr) => (
                        <div
                          key={tr.id}
                          className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 bg-white dark:bg-slate-900"
                        >
                          <div>
                            <div className="text-xs font-bold text-slate-800 dark:text-slate-100">
                              Test #{tr.orderIndex}{' '}
                              {tr.isSample && (
                                <span className="text-[10px] font-normal text-slate-400">(Sample)</span>
                              )}
                            </div>
                            <div className="text-[11px] font-mono text-slate-500">
                              {tr.timeMs}ms · {tr.memoryKb}KB
                            </div>
                          </div>
                          <span
                            className={`px-2 py-0.5 rounded text-xs font-bold ${
                              tr.verdict === 'AC'
                                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                                : 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                            }`}
                          >
                            {tr.verdict}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
