import { Spinner } from '../Spinner';
import type { LoadingScreenProps } from './model';

export function LoadingScreen({ message = 'Loading...' }: LoadingScreenProps) {
  return (
    <div className="w-screen h-screen flex items-center justify-center bg-gray-50">
      <div className="flex flex-col items-center gap-3">
        <Spinner size="md" />
        <span className="text-sm text-gray-500 font-medium">{message}</span>
      </div>
    </div>
  );
}
