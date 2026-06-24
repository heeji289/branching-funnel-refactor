import type { RegionForm } from './form';
import type { StepId } from './steps';

// 행정구역 데이터(부분 집합). 시/도는 세 종류로 갈린다:
//  - single : 하위 구역 없이 끝 (세종)
//  - metro  : 자치구 선택 (특별시·광역시)
//  - province: 시·군 선택, 일부 큰 시는 그 아래 일반구까지
interface CityNode {
  name: string;
  districts: string[]; // 일반구 (없으면 빈 배열)
}

type SidoNode =
  | { name: string; kind: 'single' }
  | { name: string; kind: 'metro'; districts: string[] }
  | { name: string; kind: 'province'; cities: CityNode[] };

export const SIDO: SidoNode[] = [
  {
    name: '서울특별시',
    kind: 'metro',
    districts: [
      '종로구', '중구', '용산구', '성동구', '광진구', '동대문구', '중랑구',
      '성북구', '강북구', '도봉구', '노원구', '은평구', '서대문구', '마포구',
      '양천구', '강서구', '구로구', '금천구', '영등포구', '동작구', '관악구',
      '서초구', '강남구', '송파구', '강동구',
    ],
  },
  {
    name: '부산광역시',
    kind: 'metro',
    districts: [
      '중구', '서구', '동구', '영도구', '부산진구', '동래구', '남구', '북구',
      '해운대구', '사하구', '금정구', '강서구', '연제구', '수영구', '사상구',
      '기장군',
    ],
  },
  {
    name: '경기도',
    kind: 'province',
    cities: [
      { name: '수원시', districts: ['장안구', '권선구', '팔달구', '영통구'] },
      { name: '성남시', districts: ['수정구', '중원구', '분당구'] },
      { name: '고양시', districts: ['덕양구', '일산동구', '일산서구'] },
      { name: '용인시', districts: ['처인구', '기흥구', '수지구'] },
      { name: '안양시', districts: ['만안구', '동안구'] },
      { name: '안산시', districts: ['상록구', '단원구'] },
      { name: '여주시', districts: [] },
      { name: '가평군', districts: [] },
      { name: '양평군', districts: [] },
    ],
  },
  {
    name: '강원특별자치도',
    kind: 'province',
    cities: [
      { name: '춘천시', districts: [] },
      { name: '원주시', districts: [] },
      { name: '강릉시', districts: [] },
      { name: '평창군', districts: [] },
      { name: '양양군', districts: [] },
    ],
  },
  { name: '세종특별자치시', kind: 'single' },
];

export function findSido(name: string | null): SidoNode | undefined {
  return SIDO.find((s) => s.name === name);
}

export function findCity(
  sidoName: string | null,
  cityName: string | null,
): CityNode | undefined {
  const sido = findSido(sidoName);
  if (sido?.kind !== 'province') return undefined;
  return sido.cities.find((c) => c.name === cityName);
}

// 각 단계의 선택지는 앞 선택에 따라 데이터에서 파생된다.
export function optionsFor(step: StepId, form: RegionForm): string[] {
  switch (step) {
    case 'sido':
      return SIDO.map((s) => s.name);
    case 'district': {
      const sido = findSido(form.sido);
      return sido?.kind === 'metro' ? sido.districts : [];
    }
    case 'city': {
      const sido = findSido(form.sido);
      return sido?.kind === 'province' ? sido.cities.map((c) => c.name) : [];
    }
    case 'gu':
      return findCity(form.sido, form.city)?.districts ?? [];
  }
}
