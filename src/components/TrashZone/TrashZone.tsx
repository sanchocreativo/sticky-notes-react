import { TrashIcon } from '../Icons';
import type { TrashZoneProps } from './model';

export function TrashZone({ trashRef, isActive }: TrashZoneProps) {
  return (
    <div
      ref={trashRef}
      className={[
        'fixed bottom-6 left-1/2 -translate-x-1/2',
        'w-20 h-20 rounded-full border-4',
        'flex flex-col items-center justify-center gap-0.5',
        'transition-all duration-150 pointer-events-none select-none',
        isActive
          ? 'bg-red-50 border-red-500 text-red-500 scale-110'
          : 'bg-white border-gray-300 text-gray-400',
      ].join(' ')}
    >
      <TrashIcon size={22} />
      <span className="text-[10px] font-medium leading-none">Delete</span>
    </div>
  );
}
