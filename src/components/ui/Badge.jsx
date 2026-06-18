import { cn } from '../../utils/helpers';

const variants = {
  default: 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)]',
  primary: 'bg-primary-500/15 text-primary-500',
  success: 'bg-emerald-500/15 text-emerald-500',
  warning: 'bg-amber-500/15 text-amber-500',
  danger: 'bg-red-500/15 text-red-500',
};

export const Badge = ({ children, variant = 'default', className, style }) => (
  <span
    className={cn(
      'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold',
      variants[variant],
      className
    )}
    style={style}
  >
    {children}
  </span>
);

export const PriorityBadge = ({ priority }) => {
  const map = {
    high: { variant: 'danger', label: 'High' },
    medium: { variant: 'warning', label: 'Medium' },
    low: { variant: 'success', label: 'Low' },
  };
  const { variant, label } = map[priority] || map.medium;
  return <Badge variant={variant}>{label}</Badge>;
};

export default Badge;
