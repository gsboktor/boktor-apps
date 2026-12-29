import { AccessibleTaskMap, Task } from '../types';

/** The order of the keys is the order of the tasks on the board. */
export const toTaskMap = (tasks: Task[]): AccessibleTaskMap => Object.fromEntries(tasks.map((task) => [task.id, task]));
