interface ChoiceListProps {
  options: string[];
  value: string | null;
  onChange: (value: string) => void;
}

export function ChoiceList({options, value, onChange}: ChoiceListProps) {
  return (
    <div className='flex flex-col gap-3'>
      {options.map((option) => (
        <button
          key={option}
          type='button'
          onClick={() => onChange(option)}
          className={`h-14 w-full rounded-lg px-5 text-left text-base transition-colors ${
            value === option
              ? 'bg-app-accent font-bold text-app-accent-foreground'
              : 'bg-app-surface text-app-text'
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
