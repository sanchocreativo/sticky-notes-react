import type { IconProps } from './types';

export function ResizeIcon({ size = 12, fill = 'currentColor', className }: IconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 12 12" fill={fill} className={className}>
      <path d="M11 5l-6 6H2l9-9v3zM11 9l-2 2H7l4-4v2z" />
    </svg>
  );
}
