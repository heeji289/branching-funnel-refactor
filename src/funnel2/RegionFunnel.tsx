import {useState} from 'react';
import {ChoiceList} from './ChoiceList';
import {SIDO} from './regions';
import {type FunnelState, INITIAL, type RegionResult} from './steps';
import {StepFrame} from './StepFrame';

interface RegionFunnelProps {
  onComplete: (result: RegionResult) => void;
  onExit: () => void;
}

export function RegionFunnel({onComplete, onExit}: RegionFunnelProps) {
  const [state, setState] = useState<FunnelState>(INITIAL);
  const [selected, setSelected] = useState<string | null>(null);

  const go = (next: FunnelState) => {
    setState(next);
    setSelected(null);
  };

  switch (state.step) {
    case 'sido': {
      const node = selected ? SIDO[selected] : null;

      return (
        <StepFrame
          title='시·도를 선택해주세요'
          onBack={onExit}
          confirmLabel={node?.kind === 'single' ? '완료' : '다음'}
          confirmDisabled={!selected}
          onConfirm={() => {
            if (!selected || !node) return;

            if (node.kind === 'metro')
              go({step: 'district', context: {sido: selected}});
            else if (node.kind === 'province')
              go({step: 'city', context: {sido: selected}});
            else onComplete({sido: selected});
          }}
        >
          <ChoiceList
            options={Object.keys(SIDO)}
            value={selected}
            onChange={setSelected}
          />
        </StepFrame>
      );
    }

    case 'district': {
      const sido = state.context.sido;
      const node = SIDO[sido];
      const options = node?.kind === 'metro' ? node.districts : [];

      return (
        <StepFrame
          title={`${sido}\n자치구를 선택해주세요`}
          onBack={() => go(INITIAL)}
          confirmLabel='완료'
          confirmDisabled={!selected}
          onConfirm={() => selected && onComplete({sido, district: selected})}
        >
          <ChoiceList
            options={options}
            value={selected}
            onChange={setSelected}
          />
        </StepFrame>
      );
    }

    case 'city': {
      const sido = state.context.sido;
      const node = SIDO[sido];
      const cities = node?.kind === 'province' ? Object.keys(node.cities) : [];
      const gu =
        selected != null && node?.kind === 'province'
          ? (node.cities[selected] ?? [])
          : [];
      return (
        <StepFrame
          title={`${sido}\n시·군을 선택해주세요`}
          onBack={() => go(INITIAL)}
          confirmLabel={selected != null && gu.length === 0 ? '완료' : '다음'}
          confirmDisabled={!selected}
          onConfirm={() => {
            if (!selected) return;
            if (gu.length > 0)
              go({step: 'gu', context: {sido, city: selected}});
            else onComplete({sido, city: selected});
          }}
        >
          <ChoiceList
            options={cities}
            value={selected}
            onChange={setSelected}
          />
        </StepFrame>
      );
    }

    case 'gu': {
      const {sido, city} = state.context;
      const node = SIDO[sido];
      const options =
        node?.kind === 'province' ? (node.cities[city] ?? []) : [];
      return (
        <StepFrame
          title={`${city}\n구를 선택해주세요`}
          onBack={() => go({step: 'city', context: {sido}})}
          confirmLabel='완료'
          confirmDisabled={!selected}
          onConfirm={() => selected && onComplete({sido, city, gu: selected})}
        >
          <ChoiceList
            options={options}
            value={selected}
            onChange={setSelected}
          />
        </StepFrame>
      );
    }
  }
}
