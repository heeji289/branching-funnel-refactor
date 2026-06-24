import { useState } from 'react';
import type { RegionForm } from './funnel/form';
import { RegionFunnel } from './funnel/ui/RegionFunnel';

export default function App() {
  const [result, setResult] = useState<RegionForm | null>(null);
  const [round, setRound] = useState(0);

  const restart = () => {
    setResult(null);
    setRound((r) => r + 1);
  };

  return (
    <div className='h-[100dvh] bg-app-bg'>
      {result ? (
        <Summary form={result} onRestart={restart} />
      ) : (
        <RegionFunnel key={round} onComplete={setResult} onExit={() => {}} />
      )}
    </div>
  );
}

// 퍼널이 모은 form 을 그대로 보여준다 — 서버 전송 없이 결과만 확인하는 데모용.
function Summary({
  form,
  onRestart,
}: {
  form: RegionForm;
  onRestart: () => void;
}) {
  const path = [form.sido, form.city, form.district, form.gu].filter(
    (v): v is string => Boolean(v),
  );

  return (
    <div className='flex h-full flex-col px-5 pb-8 pt-14 text-app-fg'>
      <h1 className='mb-6 text-2xl font-bold'>선택한 지역</h1>

      <p className='text-lg text-app-text'>{path.join(' ')}</p>

      <pre className='mt-6 overflow-auto rounded-lg bg-app-surface p-4 text-xs text-app-muted'>
        {JSON.stringify(form, null, 2)}
      </pre>

      <div className='mt-auto'>
        <button
          type='button'
          onClick={onRestart}
          className='h-14 w-full rounded-sm bg-app-accent font-bold text-app-accent-foreground active:opacity-90'
        >
          다시 하기
        </button>
      </div>
    </div>
  );
}
