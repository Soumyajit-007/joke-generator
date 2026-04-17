import type {JokeDisplayProps} from '../types/joke.ts';


export const JokeDisplay = ({ joke }: JokeDisplayProps) => {
  return (
    <div className="bg-slate-50 p-10 rounded-2xl border-2 border-slate-200 shadow-md animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="space-y-8">
        <div className="relative bg-white p-8 rounded-xl border border-indigo-200">
          <span className="text-7xl absolute -top-8 -left-6 opacity-20 text-indigo-600 font-serif">"</span>
          <p className="text-2xl text-slate-800 font-semibold leading-relaxed relative z-10 text-center">
            {joke.setup}
          </p>
        </div>
        
        <div className="flex items-center justify-center">
          <div className="h-1 bg-gradient-to-r from-transparent via-indigo-300 to-transparent flex-1"></div>
        </div>
        
        <div className="bg-gradient-to-br from-indigo-600 to-blue-600 p-8 rounded-xl text-white shadow-lg">
          <p className="text-3xl font-bold tracking-tight text-center leading-relaxed">
            {joke.punchline}
          </p>
        </div>
      </div>
    </div>
  );
};