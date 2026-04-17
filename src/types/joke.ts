export interface Joke {
  id: number;
  type: string;
  setup: string;
  punchline: string;
}

export interface JokeDisplayProps {
  joke: Joke;
}

export interface StatusMessageProps {
  type: 'loading' | 'error';
  message: string;
}
