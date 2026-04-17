import type{StatusMessageProps} from '../types/joke.ts';

export const StatusMessage = ({ type, message }: StatusMessageProps) => {
  const isError = type === 'error';
  
  return (
    <div className="flex flex-col items-center justify-center space-y-4 min-h-[200px]">
      {type === 'loading' && (
        <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
      )}
      <p className={`text-center text-lg font-medium max-w-sm ${
        isError 
          ? 'text-red-700 bg-red-50 p-6 rounded-lg border border-red-200' 
          : 'text-slate-600 italic animate-pulse'
      }`}>
        {message}
      </p>
    </div>
  );
};