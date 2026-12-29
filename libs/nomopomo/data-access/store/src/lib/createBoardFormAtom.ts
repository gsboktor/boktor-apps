import { atom } from 'jotai';
import { atomWithReset, RESET } from 'jotai/utils';
import { ZodError } from 'zod';
import { activeModalAtom } from './activeModalAtom';
import { createNewBoardAtom } from './kanbanAtom';
import { createBoardFormSchema } from './schema';
import { FieldError, getFieldErrors } from './schema/getFieldErrors';

type BoardForm = {
  boardName?: string;
  boardTheme?: string;
};

type BoardFormValidationError = Partial<Record<'boardName', FieldError>>;

const _boardFormValues = atomWithReset<BoardForm>({});
const _boardFormFieldErrors = atomWithReset<BoardFormValidationError>({});

export const setBoardFormValues = atom<BoardForm | undefined, [Partial<BoardForm>], void>(
  (get) => get(_boardFormValues),
  (get, set, update) => {
    if (update) {
      set(_boardFormValues, { ...get(_boardFormValues), ...update });
    }
  },
);

export const boardFormErrors = atom<BoardFormValidationError | undefined, [BoardFormValidationError], void>(
  (get) => get(_boardFormFieldErrors),
  (_, set, update: BoardFormValidationError) => {
    if (update) {
      set(_boardFormFieldErrors, update);
    }
  },
);

export const validateBoardForm = atom<null, [undefined], void>(null, (get, set) => {
  try {
    const fields = createBoardFormSchema.parse(get(_boardFormValues));
    set(createNewBoardAtom, {
      boardName: fields.boardName,
      boardTheme: get(_boardFormValues)?.boardTheme ?? '#D3D3D3',
    });
    set(activeModalAtom, {
      show: false,
      Component: null,
    });

    set(_boardFormFieldErrors, RESET);
    set(_boardFormValues, RESET);
  } catch (e) {
    if (e instanceof ZodError) {
      console.log(e);
      set(boardFormErrors, getFieldErrors(e));
    }
  }
});
