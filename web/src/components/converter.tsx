"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Download, ImageIcon, Loader2, Trash2, UploadCloud, X } from "lucide-react";
import { baseName, convertImage, formatBytes, TARGETS, type Target } from "@/lib/image";

type Item = {
  id: string;
  name: string;
  inputSize: number;
  inputType: string;
  status: "queued" | "working" | "done" | "error";
  outBlob?: Blob;
  outSize?: number;
  outUrl?: string;
  outName?: string;
  dims?: string;
  error?: string;
};

const ACCEPT = "image/webp,image/png,image/jpeg,.webp,.png,.jpg,.jpeg";
let counter = 0;

export function Converter() {
  const [items, setItems] = useState<Item[]>([]);
  const [target, setTarget] = useState<Target>("png");
  const [quality, setQuality] = useState(0.92);
  const [busy, setBusy] = useState(false);
  const [drag, setDrag] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const showQuality = target !== "png";

  const addFiles = useCallback((files: File[]) => {
    const imgs = files.filter((f) => /image\/(webp|png|jpeg)/.test(f.type) || /\.(webp|png|jpe?g)$/i.test(f.name));
    if (!imgs.length) return;
    const next: Item[] = imgs.map((f) => {
      const id = `f${++counter}`;
      fileMap.set(id, f);
      return {
        id,
        name: f.name,
        inputSize: f.size,
        inputType: f.type || "image",
        status: "queued" as const,
      };
    });
    setItems((prev) => [...prev, ...next]);
  }, []);

  // keep a ref of items for the async loop
  const itemsRef = useRef<Item[]>([]);
  itemsRef.current = items;

  // Changing the output format/quality invalidates prior results — reset them
  // back to "ready" so the next Convert re-encodes with the new settings.
  useEffect(() => {
    setItems((prev) => {
      if (!prev.some((x) => x.status === "done" || x.status === "error")) return prev;
      return prev.map((x) => {
        if (x.outUrl) URL.revokeObjectURL(x.outUrl);
        return { ...x, status: "queued", outBlob: undefined, outUrl: undefined, outSize: undefined, outName: undefined, dims: undefined, error: undefined };
      });
    });
  }, [target, quality]);

  const run = useCallback(async () => {
    setBusy(true);
    const current = itemsRef.current;
    for (const it of current) {
      if (it.status === "done") continue;
      const file = fileMap.get(it.id);
      if (!file) continue;
      update(it.id, { status: "working", error: undefined });
      try {
        const { blob, width, height } = await convertImage(file, target, quality);
        const url = URL.createObjectURL(blob);
        const ext = target;
        update(it.id, {
          status: "done",
          outBlob: blob,
          outSize: blob.size,
          outUrl: url,
          outName: `${baseName(it.name)}.${ext}`,
          dims: `${width}×${height}`,
        });
      } catch (e) {
        update(it.id, { status: "error", error: e instanceof Error ? e.message : "Failed" });
      }
    }
    setBusy(false);
  }, [target, quality]);

  function update(id: string, patch: Partial<Item>) {
    setItems((prev) => prev.map((x) => (x.id === id ? { ...x, ...patch } : x)));
  }
  function remove(id: string) {
    fileMap.delete(id);
    setItems((prev) => {
      const t = prev.find((x) => x.id === id);
      if (t?.outUrl) URL.revokeObjectURL(t.outUrl);
      return prev.filter((x) => x.id !== id);
    });
  }
  function clearAll() {
    items.forEach((x) => x.outUrl && URL.revokeObjectURL(x.outUrl));
    items.forEach((x) => fileMap.delete(x.id));
    setItems([]);
  }

  async function downloadAll() {
    const done = items.filter((x) => x.status === "done" && x.outBlob);
    if (!done.length) return;
    if (done.length === 1) {
      triggerDownload(done[0].outUrl!, done[0].outName!);
      return;
    }
    const JSZip = (await import("jszip")).default;
    const zip = new JSZip();
    const seen = new Map<string, number>();
    for (const it of done) {
      let n = it.outName!;
      const c = seen.get(n) || 0;
      if (c) n = n.replace(/(\.[^.]+)$/, `-${c}$1`);
      seen.set(it.outName!, c + 1);
      zip.file(n, it.outBlob!);
    }
    const blob = await zip.generateAsync({ type: "blob" });
    const url = URL.createObjectURL(blob);
    triggerDownload(url, `webp-import-converted-${done.length}.zip`);
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  const doneCount = items.filter((x) => x.status === "done").length;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      {/* left: dropzone + list */}
      <div className="order-2 lg:order-1">
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDrag(true);
          }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDrag(false);
            addFiles(Array.from(e.dataTransfer.files));
          }}
          onClick={() => inputRef.current?.click()}
          role="button"
          tabIndex={0}
          className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-12 text-center transition-colors ${
            drag ? "border-accent bg-accent/5" : "border-border hover:border-border-strong bg-surface"
          }`}
        >
          <UploadCloud className="mb-3 text-muted" size={30} />
          <p className="font-medium">Drop images here, or click to browse</p>
          <p className="mt-1 text-sm text-muted">WebP, PNG, JPG, JPEG · batch supported · never uploaded</p>
          <input
            ref={inputRef}
            type="file"
            accept={ACCEPT}
            multiple
            hidden
            onChange={(e) => {
              addFiles(Array.from(e.target.files ?? []));
              e.target.value = "";
            }}
          />
        </div>

        {items.length > 0 && (
          <ul className="mt-4 space-y-2">
            {items.map((it) => (
              <li key={it.id} className="flex items-center gap-3 rounded-lg border border-border bg-card p-3">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-surface text-muted">
                  {it.status === "working" ? <Loader2 size={16} className="animate-spin" /> : <ImageIcon size={16} />}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{it.name}</p>
                  <p className="truncate text-xs text-muted">
                    {it.status === "error" ? (
                      <span className="text-red-500">{it.error}</span>
                    ) : it.status === "done" ? (
                      <>
                        {it.dims} · {formatBytes(it.inputSize)} → {formatBytes(it.outSize!)} · {it.outName?.split(".").pop()?.toUpperCase()}
                      </>
                    ) : (
                      <>{formatBytes(it.inputSize)} · ready</>
                    )}
                  </p>
                </div>
                {it.status === "done" && (
                  <a
                    href={it.outUrl}
                    download={it.outName}
                    className="grid h-8 w-8 place-items-center rounded-md border border-border text-muted hover:text-accent"
                    aria-label="Download"
                  >
                    <Download size={15} />
                  </a>
                )}
                <button
                  onClick={() => remove(it.id)}
                  className="grid h-8 w-8 place-items-center rounded-md text-muted hover:text-foreground"
                  aria-label="Remove"
                >
                  <X size={15} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* right: controls */}
      <div className="order-1 h-fit rounded-xl border border-border bg-card p-5 lg:order-2 lg:sticky lg:top-24">
        <h2 className="text-sm font-semibold">Convert to</h2>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {TARGETS.map((t) => (
            <button
              key={t.value}
              onClick={() => setTarget(t.value)}
              className={`rounded-lg border p-3 text-left transition-colors ${
                target === t.value ? "border-accent bg-accent/5" : "border-border hover:border-border-strong"
              }`}
            >
              <div className="text-sm font-semibold">{t.label}</div>
              <div className="mt-0.5 text-[11px] leading-tight text-muted">{t.note}</div>
            </button>
          ))}
        </div>

        {showQuality && (
          <div className="mt-5">
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="q" className="font-medium">
                Quality
              </label>
              <span className="tabular-nums text-muted">{Math.round(quality * 100)}%</span>
            </div>
            <input
              id="q"
              type="range"
              min={0.4}
              max={1}
              step={0.01}
              value={quality}
              onChange={(e) => setQuality(parseFloat(e.target.value))}
              className="mt-2 w-full accent-accent"
            />
          </div>
        )}

        <button
          onClick={run}
          disabled={busy || items.length === 0}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-accent-fg transition-colors hover:bg-accent-hover disabled:opacity-40"
        >
          {busy ? <Loader2 size={16} className="animate-spin" /> : null}
          {busy ? "Converting…" : `Convert ${items.length || ""}`.trim()}
        </button>

        {doneCount > 0 && (
          <button
            onClick={downloadAll}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-semibold hover:bg-surface"
          >
            <Download size={16} />
            {doneCount > 1 ? `Download all (${doneCount}) as .zip` : "Download"}
          </button>
        )}
        {items.length > 0 && (
          <button
            onClick={clearAll}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm text-muted hover:text-foreground"
          >
            <Trash2 size={15} /> Clear
          </button>
        )}

        <p className="mt-4 text-[11px] leading-relaxed text-muted">
          Runs entirely in your browser. Images are never uploaded. JPG and JPEG are identical formats — only the
          extension differs.
        </p>
      </div>
    </div>
  );
}

// module-level map keeps File objects out of React state (they aren't serializable)
const fileMap = new Map<string, File>();

function triggerDownload(url: string, name: string) {
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
}
