import {ChevronLeft} from 'lucide-react';
import type {ReactNode} from 'react';

interface StepFrameProps {
  title: string;
  onBack: () => void;
  confirmLabel: string;
  confirmDisabled: boolean;
  onConfirm: () => void;
  children: ReactNode;
}

export function StepFrame({
  title,
  onBack,
  confirmLabel,
  confirmDisabled,
  onConfirm,
  children,
}: StepFrameProps) {
  return (
    <div className='relative flex h-full flex-col bg-app-bg'>
      <header className='fixed left-0 right-0 top-0 z-50 flex h-[65px] items-center bg-app-bg px-4'>
        <button type='button' onClick={onBack} className='-ml-1 p-1'>
          <ChevronLeft size={28} className='text-app-fg' />
        </button>
      </header>

      <div className='flex-1 overflow-y-auto px-5 pb-32 pt-[89px]'>
        <h1 className='mb-7 whitespace-pre-line text-2xl font-bold text-app-fg'>
          {title}
        </h1>
        {children}
      </div>

      <div className='absolute bottom-0 left-0 right-0 bg-app-bg px-5 pb-5'>
        <button
          type='button'
          onClick={onConfirm}
          disabled={confirmDisabled}
          className='h-14 w-full rounded-sm bg-app-accent font-bold text-app-accent-foreground transition-opacity active:opacity-90 disabled:bg-app-disabled disabled:text-app-disabled-foreground'
        >
          {confirmLabel}
        </button>
      </div>
    </div>
  );
}
