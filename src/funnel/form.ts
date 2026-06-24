export interface RegionForm {
  sido: string | null;
  district: string | null; // 자치구 (특별시·광역시)
  city: string | null; // 시·군 (도)
  gu: string | null; // 일반구 (도 안의 큰 시)
}

export const EMPTY_FORM: RegionForm = {
  sido: null,
  district: null,
  city: null,
  gu: null,
};

// 상위 선택을 바꾸면 그 아래 선택은 의미가 없어지므로 함께 비운다 — form 정합 불변식.
function resetBelow(form: RegionForm): RegionForm {
  return { ...form, district: null, city: null, gu: null };
}

export function setSido(form: RegionForm, sido: string): RegionForm {
  return { ...resetBelow(form), sido };
}

export function setCity(form: RegionForm, city: string): RegionForm {
  return { ...form, city, gu: null };
}
