import { useState, useEffect, useCallback } from 'react';
import type{ Joke } from './types/joke.ts';
import { JokeDisplay } from './components/JokeDisplay.tsx';
import { StatusMessage } from './components/StatusMessage.tsx';
import { CenteredCard } from './components/CenteredCard';

function App() {
  const [joke, setJoke] = useState<Joke | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchJoke = useCallback( async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('https://official-joke-api.appspot.com/random_joke');
      if (!response.ok) throw new Error('Could not reach the joke server.');
      const data: Joke = await response.json();
      setJoke(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  },[]);

  useEffect(() => {
    fetchJoke();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 flex items-center justify-center p-4">
      <CenteredCard className="gap-8 py-14 px-10">
        <div className="w-full text-center mb-6">
          <h1 className="text-5xl font-extrabold text-indigo-700 mb-2 tracking-tight drop-shadow-lg">Pun Master</h1>
          <p className="text-indigo-400 text-lg font-medium">Laugh out loud with clever jokes</p>
        </div>
        <div className="w-full flex flex-col items-center justify-center gap-6">
          {loading && <StatusMessage type="loading" message="Brewing a fresh pun..." />}
          {error && <StatusMessage type="error" message={error} />}
          {!loading && !error && joke && <JokeDisplay joke={joke} />}
        </div>
        <footer className="w-full mt-8 flex justify-center">
          <button
            onClick={fetchJoke}
            disabled={loading}
            className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-300 bg-gradient-to-r from-indigo-600 to-blue-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 hover:from-indigo-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            {loading ? 'Thinking...' : 'Another One!'}
          </button>
        </footer>
      </CenteredCard>
    </div>
  );
}

export default App;