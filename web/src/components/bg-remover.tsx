"use client";

import { useCallback, useRef, useState } from "react";
import { Download, Loader2, RotateCcw, Sparkles, UploadCloud } from "lucide-react";
import { baseName, formatBytes } from "@/lib/image";

type Phase = "idle" | "loading" | "working" | "done" | "error";

export function BgRemover() {
  const [srcUrl, setSrcUrl] = useState<string | null>(null);
  const [srcFile, setSrcFile] = useState<File | null>(null);
  const [outUrl, setOutUrl] = useState<string | null>(null);
  const [outSize, setOutSize] = useState<number>(0);
  const [phase, setPhase] = useState<Phase>("idle");
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [drag, setDrag] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const reset = () => {
    if (srcUrl) URL.revokeObjectURL(srcUrl);
    if (outUrl) URL.revokeObjectURL(outUrl);
    setSrcUrl(null);
    setSrcFile(null);
    setOutUrl(null);
    setOutSize(0);
    setPhase("idle");
    setProgress(0);
    setStatus("");
    setError("");
  };

  const pick = useCallback(
    (file?: File) => {
      if (!file) return;
      if (srcUrl) URL.revokeObjectURL(srcUrl);
      if (outUrl) URL.revokeObjectURL(outUrl);
      setOutUrl(null);
      setError("");
      setPhase("idle");
      setSrcFile(file);
      setSrcUrl(URL.createObjectURL(file));
    },
    [srcUrl, outUrl],
  );

  const runRemoval = useCallback(async () => {
    if (!srcFile) return;
    setError("");
    setPhase("loading");
    setStatus("Loading the on-device model…");
    setProgress(0);
    try {
      const { removeBackground } = await import("@imgly/background-removal");
      const blob = await removeBackground(srcFile, {
        output: { format: "image/png" },
        progress: (key: string, current: number, total: number) => {
          const pct = total ? Math.round((current / total) * 100) : 0;
          if (key.startsWith("fetch")) {
            setPhase("loading");
            setStatus("Downloading model (first run only)…");
          } else {
            setPhase("working");
            setStatus("Removing background…");
          }
          setProgress(pct);
        },
      });
      const url = URL.createObjectURL(blob);
      setOutUrl(url);
      setOutSize(blob.size);
      setPhase("done");
      setStatus("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Background removal failed");
      setPhase("error");
    }
  }, [srcFile]);

  const busy = phase === "loading" || phase === "working";

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* input */}
      <div>
        <h2 className="mb-3 text-sm font-semibold text-muted">Original</h2>
        {!srcUrl ? (
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDrag(true);
            }}
            onDragLeave={() => setDrag(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDrag(false);
              pick(e.dataTransfer.files?.[0]);
            }}
            onClick={() => inputRef.current?.click()}
            role="button"
            tabIndex={0}
            className={`flex aspect-square cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 text-center transition-colors ${
              drag ? "border-accent bg-accent/5" : "border-border hover:border-border-strong bg-surface"
            }`}
          >
            <UploadCloud className="mb-3 text-muted" size={30} />
            <p className="font-medium">Drop an image, or click to browse</p>
            <p className="mt-1 text-sm text-muted">WebP, PNG or JPG · processed on your device</p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-border bg-checker">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={srcUrl} alt="Original" className="mx-auto max-h-[420px] w-full object-contain" />
          </div>
        )}
        <input
          ref={inputRef}
          type="file"
          accept="image/webp,image/png,image/jpeg,.webp,.png,.jpg,.jpeg"
          hidden
          onChange={(e) => {
            pick(e.target.files?.[0] ?? undefined);
            e.target.value = "";
          }}
        />
      </div>

      {/* output */}
      <div>
        <h2 className="mb-3 text-sm font-semibold text-muted">Background removed</h2>
        <div className="flex aspect-square items-center justify-center overflow-hidden rounded-xl border border-border bg-checker">
          {outUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={outUrl} alt="Background removed" className="max-h-[420px] w-full object-contain" />
          ) : busy ? (
            <div className="flex w-full max-w-xs flex-col items-center gap-3 px-6 text-center">
              <Loader2 className="animate-spin text-accent" size={26} />
              <p className="text-sm font-medium">{status}</p>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-border">
                <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${progress}%` }} />
              </div>
            </div>
          ) : error ? (
            <p className="px-6 text-center text-sm text-red-500">{error}</p>
          ) : (
            <p className="px-6 text-center text-sm text-muted">The cut-out result will appear here.</p>
          )}
        </div>
      </div>

      {/* actions */}
      <div className="lg:col-span-2">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={runRemoval}
            disabled={!srcFile || busy}
            className="flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-accent-fg transition-colors hover:bg-accent-hover disabled:opacity-40"
          >
            {busy ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
            {busy ? "Processing…" : outUrl ? "Run again" : "Remove background"}
          </button>
          {outUrl && (
            <a
              href={outUrl}
              download={`${baseName(srcFile?.name || "image")}-no-bg.png`}
              className="flex items-center gap-2 rounded-lg border border-border px-5 py-2.5 text-sm font-semibold hover:bg-surface"
            >
              <Download size={16} /> Download PNG {outSize ? `· ${formatBytes(outSize)}` : ""}
            </a>
          )}
          {srcUrl && (
            <button
              onClick={reset}
              className="flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm text-muted hover:text-foreground"
            >
              <RotateCcw size={15} /> Start over
            </button>
          )}
        </div>
        <p className="mt-4 max-w-2xl text-[12px] leading-relaxed text-muted">
          Powered by an in-browser AI model — your image never leaves your device. The model (~a few MB) is downloaded
          once on first use and then cached for offline use.
        </p>
      </div>
    </div>
  );
}
