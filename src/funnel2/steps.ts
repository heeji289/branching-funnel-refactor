export type StepId = 'sido' | 'district' | 'city' | 'gu';

// 각 단계 진입 시 보장되는 데이터
type Context = {
  sido: Record<string, never>;
  district: {sido: string};
  city: {sido: string};
  gu: {sido: string; city: string};
};

// 단계와 그 단계 데이터를 한 묶음으로
export type FunnelState = {
  [K in StepId]: {step: K; context: Context[K]};
}[StepId];

// 완료 시 모인 결과.
export type RegionResult =
  | {sido: string}
  | {sido: string; district: string}
  | {sido: string; city: string}
  | {sido: string; city: string; gu: string};

export const INITIAL: FunnelState = {step: 'sido', context: {}};
