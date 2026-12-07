/**
 * Component trình soạn thảo mã nguồn tích hợp VS Code Monaco Editor chạy 100% Offline:
 * - Nạp trực tiếp gói `monaco-editor` và Web Worker nội bộ từ bundle Vite thay vì tải qua CDN,
 *   đảm bảo trang làm bài luôn hoạt động ngay cả khi máy demo không có kết nối Internet.
 * - Khi chạy trong môi trường kiểm thử đơn vị (`MODE === 'test'` / jsdom), tự động chuyển sang
 *   `<textarea>` nhẹ để tăng tốc độ chạy Vitest.
 */
import { useEffect, useState } from 'react';
import Editor, { loader } from '@monaco-editor/react';

let monacoConfiguredPromise: Promise<void> | null = null;

function ensureOfflineMonaco(): Promise<void> {
  if (!monacoConfiguredPromise) {
    monacoConfiguredPromise = Promise.all([
      import('monaco-editor'),
      import('monaco-editor/editor/editor.worker?worker'),
    ]).then(([monaco, workerMod]) => {
      const EditorWorker = workerMod.default;
      if (typeof window !== 'undefined' && !('MonacoEnvironment' in window)) {
        (window as unknown as { MonacoEnvironment: { getWorker: () => Worker } }).MonacoEnvironment = {
          getWorker: () => new EditorWorker(),
        };
      }
      loader.config({ monaco });
    });
  }
  return monacoConfiguredPromise;
}

export interface CodeEditorProps {
  language: string;
  value: string;
  onChange?: (value: string | undefined) => void;
  readOnly?: boolean;
  fontSize?: number;
}

export function CodeEditor({
  language,
  value,
  onChange,
  readOnly = false,
  fontSize = 14,
}: CodeEditorProps) {
  const isTestEnv = import.meta.env.MODE === 'test';
  const [ready, setReady] = useState(isTestEnv);

  useEffect(() => {
    if (isTestEnv) return;
    let mounted = true;
    ensureOfflineMonaco().then(() => {
      if (mounted) setReady(true);
    });
    return () => {
      mounted = false;
    };
  }, [isTestEnv]);

  if (isTestEnv) {
    return (
      <textarea
        aria-label="Code Editor"
        data-testid="code-editor"
        readOnly={readOnly}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        className="w-full h-full bg-slate-900 text-slate-100 font-mono text-xs p-3"
      />
    );
  }

  if (!ready) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-[#1e1e1e] text-xs text-slate-400 font-mono">
        Đang khởi tạo trình soạn thảo Monaco...
      </div>
    );
  }

  return (
    <Editor
      height="100%"
      theme="vs-dark"
      language={language}
      value={value}
      onChange={onChange}
      options={{
        readOnly,
        minimap: { enabled: false },
        fontSize,
        fontFamily: 'JetBrains Mono, Consolas, monospace',
        scrollBeyondLastLine: false,
        automaticLayout: true,
        tabSize: 4,
        padding: { top: 12, bottom: 12 },
      }}
    />
  );
}
