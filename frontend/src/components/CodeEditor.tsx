/**
 * Component trình soạn thảo mã nguồn tích hợp VS Code Monaco Editor chạy 100% Offline:
 * - Nạp trực tiếp gói `monaco-editor` và Web Worker nội bộ từ bundle Vite thay vì tải qua CDN,
 *   đảm bảo trang làm bài luôn hoạt động ngay cả khi máy demo không có kết nối Internet.
 * - Khi chạy trong môi trường kiểm thử đơn vị (`MODE === 'test'` / jsdom), tự động chuyển sang
 *   `<textarea>` nhẹ để tăng tốc độ chạy Vitest.
 */
import { useEffect, useRef, useState } from 'react';
import Editor, { loader, type OnMount } from '@monaco-editor/react';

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
  disablePaste?: boolean;
  onBlockedPaste?: () => void;
}

export function CodeEditor({
  language,
  value,
  onChange,
  readOnly = false,
  fontSize = 14,
  disablePaste = false,
  onBlockedPaste,
}: CodeEditorProps) {
  const isTestEnv = import.meta.env.MODE === 'test';
  const [ready, setReady] = useState(isTestEnv);
  const disablePasteRef = useRef(disablePaste);
  const onBlockedPasteRef = useRef(onBlockedPaste);
  const pasteDisposableRef = useRef<{ dispose: () => void } | null>(null);

  useEffect(() => {
    disablePasteRef.current = disablePaste;
    onBlockedPasteRef.current = onBlockedPaste;
  }, [disablePaste, onBlockedPaste]);

  useEffect(() => {
    return () => {
      pasteDisposableRef.current?.dispose();
      pasteDisposableRef.current = null;
    };
  }, []);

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

  const handleEditorMount: OnMount = (editor) => {
    pasteDisposableRef.current?.dispose();
    pasteDisposableRef.current = editor.onDidPaste((e) => {
      if (!disablePasteRef.current) return;
      editor.executeEdits('anti-paste', [{ range: e.range, text: '' }]);
      onBlockedPasteRef.current?.();
    });
  };

  if (isTestEnv) {
    return (
      <textarea
        aria-label="Code Editor"
        data-testid="code-editor"
        readOnly={readOnly}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        onPaste={(e) => {
          if (!disablePaste) return;
          e.preventDefault();
          onBlockedPaste?.();
        }}
        onDrop={(e) => {
          if (!disablePaste) return;
          e.preventDefault();
          onBlockedPaste?.();
        }}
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
    <div
      className="h-full w-full"
      onPasteCapture={(e) => {
        if (!disablePasteRef.current) return;
        e.preventDefault();
        e.stopPropagation();
        onBlockedPasteRef.current?.();
      }}
      onDropCapture={(e) => {
        if (!disablePasteRef.current) return;
        e.preventDefault();
        e.stopPropagation();
        onBlockedPasteRef.current?.();
      }}
    >
      <Editor
        height="100%"
        theme="vs-dark"
        language={language}
        value={value}
        onChange={onChange}
        onMount={handleEditorMount}
        options={{
          readOnly,
          contextmenu: !disablePaste,
          minimap: { enabled: false },
          fontSize,
          fontFamily: 'JetBrains Mono, Consolas, monospace',
          scrollBeyondLastLine: false,
          automaticLayout: true,
          tabSize: 4,
          padding: { top: 12, bottom: 12 },
        }}
      />
    </div>
  );
}
