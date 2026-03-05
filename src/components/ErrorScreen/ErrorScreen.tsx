import type { ErrorScreenProps } from './model';

export function ErrorScreen({ message }: ErrorScreenProps) {
  return (
    <div className="w-screen h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center max-w-sm">
        <p className="text-red-600 font-semibold mb-1">Something went wrong</p>
        <p className="text-red-400 text-sm">{message}</p>
      </div>
    </div>
  );
}
