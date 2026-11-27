// Local IndexedDB File Vault — stores real PDFs and Photos (JPG/PNG/WebP) per Unit offline!
window.STUDY_VAULT = (function () {
  'use strict';

  const DB_NAME = 'english_study_lab_vault_v1';
  const STORE_NAME = 'files';
  let dbPromise = null;

  function openDb() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) {
        reject(new Error('IndexedDB not supported in this browser.'));
        return;
      }
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          const store = db.createObjectStore(STORE_NAME, { keyPath: 'id' });
          store.createIndex('unitId', 'unitId', { unique: false });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    return dbPromise;
  }

  async function addFiles(unitId, fileList) {
    const db = await openDb();
    const added = [];
    for (const file of Array.from(fileList || [])) {
      const id = `file_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
      const record = {
        id,
        unitId: String(unitId || 'unit10'),
        name: file.name,
        type: file.type || (file.name.toLowerCase().endsWith('.pdf') ? 'application/pdf' : 'image/jpeg'),
        size: file.size,
        addedAt: new Date().toISOString().slice(0, 10),
        blob: file
      };
      await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).put(record);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
      added.push(record);
    }
    return added;
  }

  async function getFilesByUnit(unitId) {
    try {
      const db = await openDb();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const idx = tx.objectStore(STORE_NAME).index('unitId');
        const req = idx.getAll(String(unitId));
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => reject(req.error);
      });
    } catch {
      return [];
    }
  }

  async function getAllFilesMeta() {
    try {
      const db = await openDb();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const req = tx.objectStore(STORE_NAME).getAll();
        req.onsuccess = () => resolve((req.result || []).map(r => ({
          id: r.id, unitId: r.unitId, name: r.name, type: r.type, size: r.size, addedAt: r.addedAt
        })));
        req.onerror = () => reject(req.error);
      });
    } catch {
      return [];
    }
  }

  async function getFileById(id) {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(id);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  }

  async function deleteFile(id) {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  function formatSize(bytes) {
    if (!bytes) return '0 KB';
    if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  return {
    addFiles,
    getFilesByUnit,
    getAllFilesMeta,
    getFileById,
    deleteFile,
    formatSize
  };
})();
