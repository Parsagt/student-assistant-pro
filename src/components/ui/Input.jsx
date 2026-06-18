import { cn } from '../../utils/helpers';

export const Input = ({
  label,
  error,
  icon,
  className,
  containerClassName,
  ...props
}) => {
  return (
    <div className={cn('flex flex-col gap-1.5', containerClassName)}>
      {label && (
        <label className="text-sm font-medium text-[var(--text-secondary)]">{label}</label>
      )}
      <div className="relative">
        {icon && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)]">
            {icon}
          </span>
        )}
        <input
          className={cn(
            'w-full px-4 py-3 rounded-[var(--radius-button)] text-sm',
            'bg-[var(--input-bg)] text-[var(--text-primary)]',
            'border border-[var(--border-color)]',
            'placeholder:text-[var(--text-tertiary)]',
            'focus:outline-none focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500',
            'transition-all duration-200',
            icon && 'pl-10',
            error && 'border-[var(--danger)] focus:ring-[var(--danger)]/40',
            className
          )}
          {...props}
        />
      </div>
      {error && <span className="text-xs text-[var(--danger)]">{error}</span>}
    </div>
  );
};

export const Textarea = ({ label, error, className, containerClassName, ...props }) => (
  <div className={cn('flex flex-col gap-1.5', containerClassName)}>
    {label && (
      <label className="text-sm font-medium text-[var(--text-secondary)]">{label}</label>
    )}
    <textarea
      className={cn(
        'w-full px-4 py-3 rounded-[var(--radius-button)] text-sm resize-none',
        'bg-[var(--input-bg)] text-[var(--text-primary)]',
        'border border-[var(--border-color)]',
        'placeholder:text-[var(--text-tertiary)]',
        'focus:outline-none focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500',
        'transition-all duration-200 min-h-[100px]',
        error && 'border-[var(--danger)]',
        className
      )}
      {...props}
    />
    {error && <span className="text-xs text-[var(--danger)]">{error}</span>}
  </div>
);

export const Select = ({ label, error, options = [], className, containerClassName, ...props }) => (
  <div className={cn('flex flex-col gap-1.5', containerClassName)}>
    {label && (
      <label className="text-sm font-medium text-[var(--text-secondary)]">{label}</label>
    )}
    <select
      className={cn(
        'w-full px-4 py-3 rounded-[var(--radius-button)] text-sm appearance-none',
        'bg-[var(--input-bg)] text-[var(--text-primary)]',
        'border border-[var(--border-color)]',
        'focus:outline-none focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500',
        className
      )}
      {...props}
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
    {error && <span className="text-xs text-[var(--danger)]">{error}</span>}
  </div>
);

export default Input;
