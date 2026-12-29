import { taskSchema, taskTagSchema } from '../schema/taskSchema';
import { Task, TaskTag } from '../types';
import { isRecord, repairFields, warnAboutSavedData } from './repairFields';

/** The first versions of the app saved a tag as its label. */
const parseTag = (saved: unknown, index: number): TaskTag | undefined => {
  const fallback = { id: index, label: '', mainColor: '#d3d3d3', icon: '🕛' };
  if (typeof saved === 'string') return { ...fallback, label: saved };
  return isRecord(saved) ? repairFields(taskTagSchema.passthrough(), saved, () => fallback) : undefined;
};

const parseTags = (saved: unknown) => (Array.isArray(saved) ? saved.flatMap((tag: unknown, index) => parseTag(tag, index) ?? []) : []);

/** The first versions of the app saved the creation time as a date string. */
const parseCreatedAt = (saved: unknown) => (typeof saved === 'string' && Date.parse(saved)) || 0;

const parseText = (saved: unknown) => (typeof saved === 'number' ? String(saved) : '');

/** Returns undefined only when the saved value is not an object, so it contains no task. */
export const parseSavedTask = (saved: unknown, id: string, parentBoardKey: string): Task | undefined => {
  if (!isRecord(saved)) {
    warnAboutSavedData('ignored a task that is not an object');
    return undefined;
  }

  return repairFields(taskSchema.passthrough(), saved, () => ({
    id,
    name: parseText(saved.name),
    desc: parseText(saved.desc),
    createdAt: parseCreatedAt(saved.createdAt),
    tags: parseTags(saved.tags),
    completedCycles: 0,
    index: 0,
    parentBoardKey,
  }));
};
