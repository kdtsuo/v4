import { cn } from '@/lib/utils';

const STAR =
  'M50 0C54 34 66 46 100 50C66 54 54 66 50 100C46 66 34 54 0 50C34 46 46 34 50 0Z';

/** The pair of four-pointed stars from the KDT logo. Size it with a height class. */
export function Sparkles({ className }: { className?: string }) {
  return (
    <svg
      viewBox='-4 -4 158 142'
      aria-hidden='true'
      className={cn('fill-chart-2 stroke-white', className)}
      strokeWidth={4}
      paintOrder='stroke'
    >
      <path d={STAR} />
      <path d={STAR} transform='translate(88 72) scale(0.62)' />
    </svg>
  );
}
