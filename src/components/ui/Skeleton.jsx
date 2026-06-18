import { cn } from '../../utils/helpers';

export const Skeleton = ({ className, width, height, circle }) => (
  <div
    className={cn('skeleton', circle ? 'rounded-full' : 'rounded-[var(--radius-button)]', className)}
    style={{ width, height }}
  />
);

export const SkeletonCard = () => (
  <div className="glass-card p-4 space-y-3">
    <Skeleton className="h-4 w-3/4" />
    <Skeleton className="h-3 w-1/2" />
    <Skeleton className="h-20 w-full" />
  </div>
);

export const SkeletonList = ({ count = 3 }) => (
  <div className="space-y-3">
    {Array.from({ length: count }).map((_, i) => (
      <SkeletonCard key={i} />
    ))}
  </div>
);

export default Skeleton;
