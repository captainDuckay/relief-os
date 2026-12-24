import { ReliefNotification } from '@captainduckay/relief';

export const withQueued = (
  queue: readonly ReliefNotification[],
  note: ReliefNotification,
  limit: number,
): readonly ReliefNotification[] => [note, ...queue].slice(0, limit);

export const withDismissed = (
  queue: readonly ReliefNotification[],
  id: string,
): readonly ReliefNotification[] => queue.filter((note) => note.id !== id);
