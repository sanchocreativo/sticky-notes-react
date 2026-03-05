import type { SpinnerProps } from './model';

const sizeMap = {
  sm: 'w-6 h-6 border-2',
  md: 'w-10 h-10 border-4',
  lg: 'w-14 h-14 border-4',
};

export function Spinner({ size = 'md' }: SpinnerProps) {
  return (
    <div
      className={`${sizeMap[size]} border-violet-300 border-t-violet-600 rounded-full animate-spin`}
    />
  );
}
