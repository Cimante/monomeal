import { reactive } from 'vue';

export interface ConfirmOptions {
  title?: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  variant?: 'default' | 'destructive';
}

const defaults: Required<ConfirmOptions> = {
  title: 'Вы уверены?',
  description: '',
  confirmText: 'Подтвердить',
  cancelText: 'Отмена',
  variant: 'default'
};

export const confirmState = reactive({
  open: false,
  ...defaults,
  resolve: null as ((value: boolean) => void) | null
});

// идемпотентная: повторный вызов ничего не сломает
export function settle(value: boolean) {
  confirmState.open = false;
  confirmState.resolve?.(value);
  confirmState.resolve = null;
}

export function useConfirm() {
  function confirm(options: ConfirmOptions = {}): Promise<boolean> {
    confirmState.resolve?.(false); // если диалог уже открыт, закрываем предыдущий как отмену
    Object.assign(confirmState, defaults, options, { open: true });
    return new Promise<boolean>((resolve) => {
      confirmState.resolve = resolve;
    });
  }

  return { confirm };
}
