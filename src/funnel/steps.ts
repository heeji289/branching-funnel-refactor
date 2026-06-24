import type { RegionForm } from './form';
import { findCity, findSido } from './regions';

export type StepId = 'sido' | 'district' | 'city' | 'gu';

export interface Step {
  id: StepId;
  done: boolean;
}

// 시/도 종류와 (도라면) 선택한 시의 일반구 유무로 경로가 갈린다.
function routeFor(form: RegionForm): StepId[] {
  const sido = findSido(form.sido);
  if (!sido) return ['sido'];
  if (sido.kind === 'single') return ['sido'];
  if (sido.kind === 'metro') return ['sido', 'district'];

  const city = findCity(form.sido, form.city);
  if (!city) return ['sido', 'city'];
  return city.districts.length > 0 ? ['sido', 'city', 'gu'] : ['sido', 'city'];
}

function isComplete(id: StepId, form: RegionForm): boolean {
  switch (id) {
    case 'sido':
      return form.sido != null;
    case 'district':
      return form.district != null;
    case 'city':
      return form.city != null;
    case 'gu':
      return form.gu != null;
  }
}

// 현재 form 의 경로 + 각 단계 완료 여부. 진행·완료는 이 목록에서만 파생한다.
export function planSteps(form: RegionForm): Step[] {
  return routeFor(form).map((id) => ({ id, done: isComplete(id, form) }));
}

export function titleFor(step: StepId, form: RegionForm): string {
  switch (step) {
    case 'sido':
      return '시·도를 선택해주세요';
    case 'district':
      return `${form.sido ?? ''}\n자치구를 선택해주세요`;
    case 'city':
      return `${form.sido ?? ''}\n시·군을 선택해주세요`;
    case 'gu':
      return `${form.city ?? ''}\n구를 선택해주세요`;
  }
}
