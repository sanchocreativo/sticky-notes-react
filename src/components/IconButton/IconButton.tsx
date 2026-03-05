import type { IconButtonProps } from './model';

// Transparent icon button with opacity-based hover feedback.
// Used anywhere an icon needs a clickable hit area without a visible background.
export function IconButton({ onClick, children, ariaLabel, className = '' }: IconButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`opacity-50 hover:opacity-100 transition-opacity ${className}`}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}
