import type { Entry } from './journal';

const databaseName = 'kuukulv-journal';
const storeName = 'entries';
let connection: Promise<IDBDatabase> | undefined;

function openJournalDatabase() {
  if (!connection) {
    connection = new Promise<IDBDatabase>((resolve, reject) => {
      const request = indexedDB.open(databaseName, 1);
      request.onupgradeneeded = () => {
        try {
          const store = request.result.createObjectStore(storeName, { keyPath: 'id' });
          const legacy = localStorage.getItem('kuukulv:journal');
          if (legacy !== null) {
            for (const entry of JSON.parse(legacy) as Entry[]) store.put(entry);
          }
        } catch (error) {
          request.transaction?.abort();
          reject(error);
        }
      };
      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        const database = request.result;
        database.onversionchange = () => {
          database.close();
          connection = undefined;
        };
        resolve(database);
      };
    }).catch((error: unknown) => {
      connection = undefined;
      throw error;
    });
  }
  return connection;
}

async function journalEntries(change?: (store: IDBObjectStore) => void): Promise<Entry[]> {
  const database = await openJournalDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(storeName, change ? 'readwrite' : 'readonly');
    const store = transaction.objectStore(storeName);
    transaction.onabort = () => reject(transaction.error);
    change?.(store);
    const entries = store.getAll();
    transaction.oncomplete = () => resolve(entries.result as Entry[]);
  });
}

export function readJournal() {
  return journalEntries();
}

function openJournalChannel() {
  if (typeof BroadcastChannel === 'undefined') return undefined;
  try {
    return new BroadcastChannel(databaseName);
  } catch {
    return undefined;
  }
}

export function subscribeJournal(listener: () => void) {
  const channel = openJournalChannel();
  if (channel) channel.onmessage = listener;
  return () => channel?.close();
}

async function changeJournal(change: (store: IDBObjectStore) => void) {
  const entries = await journalEntries(change);
  const channel = openJournalChannel();
  if (channel) {
    channel.postMessage('changed');
    channel.close();
  }
  return entries;
}

export function saveJournalEntry(entry: Entry) {
  return changeJournal((store) => { store.put(entry); });
}

export function removeJournalEntry(id: string) {
  return changeJournal((store) => { store.delete(id); });
}
