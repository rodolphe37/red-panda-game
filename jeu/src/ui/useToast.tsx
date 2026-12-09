import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';

/** Message bref en bas de l'écran (3,5 s). */
export function useToast(): [ReactNode, (text: string) => void] {
  const [message, setMessage] = useState('');
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const toast = useCallback((text: string) => {
    clearTimeout(timer.current);
    setMessage(text);
    timer.current = setTimeout(() => setMessage(''), 3500);
  }, []);
  return [message ? <div className="toast" role="status">{message}</div> : null, toast];
}
