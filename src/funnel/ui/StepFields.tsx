import type { Dispatch, SetStateAction } from 'react';
import { type RegionForm, setCity, setSido } from '../form';
import { optionsFor } from '../regions';
import type { StepId } from '../steps';
import { ChoiceList } from './ChoiceList';

interface StepFieldsProps {
  step: StepId;
  form: RegionForm;
  setForm: Dispatch<SetStateAction<RegionForm>>;
}

export function StepFields({ step, form, setForm }: StepFieldsProps) {
  const items = optionsFor(step, form).map((name) => ({ value: name, label: name }));

  switch (step) {
    case 'sido':
      return (
        <ChoiceList
          items={items}
          value={form.sido}
          onChange={(value) => setForm((f) => setSido(f, value))}
        />
      );
    case 'district':
      return (
        <ChoiceList
          items={items}
          value={form.district}
          onChange={(value) => setForm((f) => ({ ...f, district: value }))}
        />
      );
    case 'city':
      return (
        <ChoiceList
          items={items}
          value={form.city}
          onChange={(value) => setForm((f) => setCity(f, value))}
        />
      );
    case 'gu':
      return (
        <ChoiceList
          items={items}
          value={form.gu}
          onChange={(value) => setForm((f) => ({ ...f, gu: value }))}
        />
      );
  }
}
