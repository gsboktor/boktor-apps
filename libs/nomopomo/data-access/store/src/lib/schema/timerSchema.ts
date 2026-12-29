import * as z from 'zod';
import { PomoTimerMode } from '../types/TimerTypes';

export const timerModeSchema = z.nativeEnum(PomoTimerMode);

export const timerSchema = z.object({
  [PomoTimerMode.WORK]: z.number(),
  [PomoTimerMode.BREAK]: z.number(),
});
