import { RESET } from 'jotai/utils';
import { notificationAtom, PomoTimerMode, store, timerSelectorAtom } from '../index';

const dispatch = jest.fn();

beforeEach(() => {
  dispatch.mockClear();
  store.set(notificationAtom, { dispatch });
  store.set(timerSelectorAtom, { newMode: PomoTimerMode.WORK, active: true });
});

describe('timer', () => {
  it('saves the time that is left in the current mode', () => {
    store.set(timerSelectorAtom, { newTime: 90 });

    expect(store.get(timerSelectorAtom)).toEqual({ time: 90, mode: PomoTimerMode.WORK, active: true });
    expect(localStorage.getItem('nomo-timer')).toBe('{"work":90,"break":60}');
  });

  it('stays in the mode at zero seconds', () => {
    store.set(timerSelectorAtom, { newTime: 0 });

    expect(store.get(timerSelectorAtom)).toMatchObject({ time: 0, mode: PomoTimerMode.WORK });
    expect(dispatch).not.toHaveBeenCalled();
  });

  it('changes the mode and notifies the user when the time is less than zero', () => {
    store.set(timerSelectorAtom, { newTime: -1 });
    expect(store.get(timerSelectorAtom)).toEqual({ time: 60, mode: PomoTimerMode.BREAK, active: true });
    expect(dispatch).toHaveBeenLastCalledWith(expect.stringContaining('Time to take a breather'));

    store.set(timerSelectorAtom, { newTime: -1 });
    expect(store.get(timerSelectorAtom)).toEqual({ time: 25 * 60, mode: PomoTimerMode.WORK, active: true });
    expect(dispatch).toHaveBeenLastCalledWith(expect.stringContaining('Grind starts now'));
  });

  it('starts a mode that the user selects from its full time, without a notification', () => {
    store.set(timerSelectorAtom, { newTime: 90 });
    store.set(timerSelectorAtom, { newMode: PomoTimerMode.BREAK });

    expect(store.get(timerSelectorAtom)).toEqual({ time: 60, mode: PomoTimerMode.BREAK, active: true });
    expect(dispatch).not.toHaveBeenCalled();
  });

  it('pauses without a change to the time, and restarts from the full time', () => {
    store.set(timerSelectorAtom, { newTime: 90 });
    store.set(timerSelectorAtom, { active: false });
    expect(store.get(timerSelectorAtom)).toEqual({ time: 90, mode: PomoTimerMode.WORK, active: false });

    store.set(timerSelectorAtom, { newTime: RESET, active: false });
    expect(store.get(timerSelectorAtom)).toEqual({ time: 25 * 60, mode: PomoTimerMode.WORK, active: false });
  });
});
