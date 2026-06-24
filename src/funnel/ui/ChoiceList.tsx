interface Choice<T extends string> {
  value: T;
  label: string;
}

interface ChoiceListProps<T extends string> {
  items: ReadonlyArray<Choice<T>>;
  value: T | null;
  onChange: (value: T) => void;
}

export function ChoiceList<T extends string>({
  items,
  value,
  onChange,
}: ChoiceListProps<T>) {
  return (
    <div className='flex flex-col gap-3'>
      {items.map((item) => {
        const active = item.value === value;
        return (
          <button
            key={item.value}
            type='button'
            onClick={() => onChange(item.value)}
            className={`h-14 w-full rounded-lg px-5 text-left text-base transition-colors ${
              active
                ? 'bg-app-accent font-bold text-app-accent-foreground'
                : 'bg-app-surface text-app-text'
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
