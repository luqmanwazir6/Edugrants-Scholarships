import { getFileFromIdb, saveFileToIdb } from './idbFiles';

export interface ProcessedFileResult {
  fileName: string;
  fileSize: string;
  fileType: string;
  previewUrl?: string;
}

function formatSize(bytes: number): string {
  const sizeKb = Math.max(1, Math.round(bytes / 1024));
  return sizeKb >= 1024 ? `${(sizeKb / 1024).toFixed(1)} MB` : `${sizeKb} KB`;
}

function readAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

async function compressImageToDataUrl(file: File, maxDim = 900): Promise<string> {
  const rawUrl = await readAsDataUrl(file);
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
      const width = Math.max(1, Math.round(img.width * scale));
      const height = Math.max(1, Math.round(img.height * scale));
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(rawUrl);
        return;
      }
      ctx.drawImage(img, 0, 0, width, height);
      resolve(canvas.toDataURL('image/jpeg', 0.72));
    };
    img.onerror = () => resolve(rawUrl);
    img.src = rawUrl;
  });
}

/**
 * Compresses images & reads files into IndexedDB (avoiding the 5MB localStorage limit).
 * Returns a lightweight `idb://...` reference that resolves cleanly for previews and MongoDB submission.
 */
export async function processPersistentUpload(file: File): Promise<ProcessedFileResult> {
  const fileName = file.name;
  const fileSize = formatSize(file.size);
  const fileType = file.type || 'application/octet-stream';

  let dataUrl: string | undefined;
  if (fileType.startsWith('image/')) {
    dataUrl = await compressImageToDataUrl(file);
  } else if (file.size <= 2 * 1024 * 1024) {
    dataUrl = await readAsDataUrl(file);
  }

  if (dataUrl) {
    const key = `sm-file-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    await saveFileToIdb(key, dataUrl);
    return {
      fileName,
      fileSize,
      fileType,
      previewUrl: `idb://${key}`,
    };
  }

  return {
    fileName,
    fileSize,
    fileType,
    previewUrl: undefined,
  };
}

export async function resolvePersistentUrl(url?: string): Promise<string | undefined> {
  if (!url) return undefined;
  if (!url.startsWith('idb://')) return url;
  const key = url.slice('idb://'.length);
  return getFileFromIdb(key);
}
