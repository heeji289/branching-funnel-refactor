import { useState } from 'react';
import { EMPTY_FORM, type RegionForm } from '../form';
import { planSteps, type StepId, titleFor } from '../steps';
import { FunnelFrame } from './FunnelFrame';
import { StepFields } from './StepFields';

interface RegionFunnelProps {
  initial?: RegionForm;
  onComplete: (form: RegionForm) => void;
  onExit: () => void;
}

// form·stepId 두 상태만 둔다. 단계 목록·진행·완료는 매 렌더 planSteps(form)에서 파생 —
// 앞 선택이 바뀌면 경로가 따라 바뀐다. initial 만 갈아끼우면 신규/수정 진입에 같이 쓴다.
export function RegionFunnel({ initial, onComplete, onExit }: RegionFunnelProps) {
  const [form, setForm] = useState<RegionForm>(initial ?? EMPTY_FORM);
  const [stepId, setStepId] = useState<StepId>('sido');

  const steps = planSteps(form);
  const at = steps.findIndex((s) => s.id === stepId);
  const current = steps[at];
  const atLast = at === steps.length - 1;

  const forward = () => {
    const next = steps[at + 1];
    if (next) {
      setStepId(next.id);
    } else if (steps.every((s) => s.done)) {
      onComplete(form);
    }
  };

  const back = () => {
    if (at > 0) setStepId(steps[at - 1].id);
    else onExit();
  };

  return (
    <FunnelFrame
      title={titleFor(stepId, form)}
      onBack={back}
      onNext={forward}
      nextDisabled={!current.done}
      nextLabel={atLast ? '완료' : '다음'}
    >
      <StepFields step={stepId} form={form} setForm={setForm} />
    </FunnelFrame>
  );
}
