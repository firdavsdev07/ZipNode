import { Zip, ZipPassThrough } from "fflate";

const CHUNK = 4 * 1024 * 1024;

export function compressStream(file: File, onProgress: (p: number) => void): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const chunks: ArrayBuffer[] = [];

    const zip = new Zip((err, chunk, final) => {
      if (err) return reject(err);
      chunks.push(chunk.buffer as ArrayBuffer);
      if (final) resolve(new Blob(chunks, { type: "application/zip" }));
    });

    const entry = new ZipPassThrough(file.name);
    zip.add(entry);

    let offset = 0;
    const reader = new FileReader();

    reader.onload = (e) => {
      const data = new Uint8Array(e.target!.result as ArrayBuffer);
      offset += data.byteLength;
      const isLast = offset >= file.size;
      entry.push(data, isLast);
      onProgress(offset / file.size);
      if (!isLast) readNext();
      else zip.end();
    };

    reader.onerror = () => reject(reader.error);

    function readNext() {
      reader.readAsArrayBuffer(file.slice(offset, offset + CHUNK));
    }

    readNext();
  });
}

export function downloadBlob(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = Object.assign(document.createElement("a"), { href: url, download: name });
  a.click();
  URL.revokeObjectURL(url);
}

export function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 ** 2) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 ** 2).toFixed(1)} MB`;
}
