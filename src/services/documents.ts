import { strToU8, zipSync } from 'fflate';
import type { Attachment } from '../types';
const database = () => new Promise<IDBDatabase>((resolve, reject) => {
  const request = indexedDB.open('notificaciones-demo-files', 1);
  request.onupgradeneeded = () => request.result.createObjectStore('files');
  request.onsuccess = () => resolve(request.result);
  request.onerror = () => reject(request.error);
});
async function access<T>(mode: IDBTransactionMode, operation: (store: IDBObjectStore) => IDBRequest<T>) {
  const db = await database();
  try {
    return await new Promise<T>((resolve, reject) => {
      const transaction = db.transaction('files', mode);
      const request = operation(transaction.objectStore('files'));
      transaction.oncomplete = () => resolve(request.result);
      transaction.onabort = () => reject(transaction.error);
      transaction.onerror = () => reject(transaction.error);
    });
  } finally { db.close(); }
}
export async function upload(file: File): Promise<Attachment> {
  if (file.size > 20 * 1024 ** 2) throw new Error(file.name + ' supera 20 MB.');
  if (!/\.pdf$/i.test(file.name) || !/^%PDF-/.test(await file.slice(0, 5).text())) throw new Error(file.name + ' debe ser un PDF válido.');
  const id = crypto.randomUUID();
  await access('readwrite', store => store.put(file, id));
  return { id, name: file.name, size: file.size };
}
export const clearFiles = () => access('readwrite', store => store.clear());
const samplePdf = () => {
  const stream = 'BT /F1 18 Tf 50 750 Td (Notificacion ficticia de demostracion) Tj ET';
  const objects = ['<< /Type /Catalog /Pages 2 0 R >>', '<< /Type /Pages /Kids [3 0 R] /Count 1 >>', '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>', '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>', '<< /Length ' + stream.length + ' >>\nstream\n' + stream + '\nendstream'];
  let pdf = '%PDF-1.4\n';
  const offsets = objects.map((object, index) => {
    const offset = pdf.length;
    pdf += (index + 1) + ' 0 obj\n' + object + '\nendobj\n';
    return String(offset).padStart(10, '0') + ' 00000 n \n';
  });
  return strToU8(pdf + 'xref\n0 6\n0000000000 65535 f \n' + offsets.join('') + 'trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n' + pdf.length + '\n%%EOF\n');
};
export async function read(file: Attachment) {
  if (file.sample) return samplePdf();
  const blob = await access<Blob | undefined>('readonly', store => store.get(file.id));
  if (!blob) throw new Error('El archivo ya no está disponible en este navegador.');
  return new Uint8Array(await blob.arrayBuffer());
}
export function saveBlob(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export async function download(files: Attachment[]) {
  if (!files.length) return;
  if (files.length === 1) {
    saveBlob(new Blob([await read(files[0])], {type:'application/pdf'}), files[0].name);
    return;
  }
  const entries = await Promise.all(files.map(async (file, index) => [
    (index + 1) + '-' + file.name.replace(/[^\p{L}\p{N} ._-]/gu, '_'), await read(file),
  ] as const));
  saveBlob(new Blob([zipSync(Object.fromEntries(entries))], {type:'application/zip'}), 'documentos.zip');
}

