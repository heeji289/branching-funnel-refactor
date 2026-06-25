import {useState} from 'react';
import {RegionFunnel} from './funnel2/RegionFunnel';
import type {RegionResult} from './funnel2/steps';

export default function App() {
  const [result, setResult] = useState<RegionResult | null>(null);
  const [round, setRound] = useState(0);

  const restart = () => {
    setResult(null);
    setRound((r) => r + 1);
  };

  return (
    <div className='h-[100dvh] bg-app-bg'>
      {result ? (
        <Summary result={result} onRestart={restart} />
      ) : (
        <RegionFunnel key={round} onComplete={setResult} onExit={() => {}} />
      )}
    </div>
  );
}

function Summary({
  result,
  onRestart,
}: {
  result: RegionResult;
  onRestart: () => void;
}) {
  const path = [
    result.sido,
    'city' in result ? result.city : undefined,
    'district' in result ? result.district : undefined,
    'gu' in result ? result.gu : undefined,
  ].filter((v): v is string => Boolean(v));

  return (
    <div className='flex h-full flex-col px-5 pb-8 pt-14 text-app-fg'>
      <h1 className='mb-6 text-2xl font-bold'>선택한 지역</h1>

      <p className='text-lg text-app-text'>{path.join(' ')}</p>

      <pre className='mt-6 overflow-auto rounded-lg bg-app-surface p-4 text-xs text-app-muted'>
        {JSON.stringify(result, null, 2)}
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
