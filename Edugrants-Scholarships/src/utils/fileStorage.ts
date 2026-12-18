import { API_CONFIG } from '@/services/apiClient';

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

async function compressImageToDataUrl(file: File, maxDim = 1100): Promise<string> {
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
      resolve(canvas.toDataURL('image/jpeg', 0.78));
    };
    img.onerror = () => resolve(rawUrl);
    img.src = rawUrl;
  });
}

/**
 * Processes an uploaded file so it persists reliably across page refreshes,
 * browser exits, and backend submissions.
 * Attempts server upload first when API is active; falls back to persistent Data URL.
 */
export async function processPersistentUpload(file: File): Promise<ProcessedFileResult> {
  const fileName = file.name;
  const fileSize = formatSize(file.size);
  const fileType = file.type || 'application/octet-stream';

  if (!API_CONFIG.useMockApi) {
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch(`${API_CONFIG.baseUrl}/uploads`, {
        method: 'POST',
        body: formData,
      });
      if (res.ok) {
        const json = (await res.json()) as {
          data?: { url?: string; fileName?: string; fileSize?: string; fileType?: string };
        };
        if (json.data?.url) {
          return {
            fileName: json.data.fileName || fileName,
            fileSize: json.data.fileSize || fileSize,
            fileType: json.data.fileType || fileType,
            previewUrl: json.data.url,
          };
        }
      }
    } catch {
      // Fall back to client-side persistent Data URL when backend is offline
    }
  }

  let previewUrl: string | undefined;
  if (fileType.startsWith('image/')) {
    previewUrl = await compressImageToDataUrl(file);
  } else if (file.size <= 1.5 * 1024 * 1024) {
    previewUrl = await readAsDataUrl(file);
  }

  return {
    fileName,
    fileSize,
    fileType,
    previewUrl,
  };
}
