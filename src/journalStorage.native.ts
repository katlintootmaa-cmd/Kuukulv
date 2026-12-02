import type { Entry } from './journal';
import { read, write } from './storage';

export async function readJournal() {
  return (await read<Entry[]>('journal')) ?? [];
}

export function subscribeJournal(_listener: () => void) {
  return () => {};
}

export async function saveJournalEntry(entry: Entry) {
  const entries = [...(await readJournal()).filter(({ id }) => id !== entry.id), entry];
  await write('journal', entries);
  return entries;
}

export async function removeJournalEntry(id: string) {
  const entries = (await readJournal()).filter((entry) => entry.id !== id);
  await write('journal', entries);
  return entries;
}
