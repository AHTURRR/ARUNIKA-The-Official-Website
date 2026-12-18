import { useCallback, useEffect, useState } from 'react';

/**
 * Efek mengetik ala kotak dialog game.
 * @param {string} text  teks yang akan diketik
 * @param {{speed?: number, instant?: boolean}} opts
 */
export default function useTypewriter(text, { speed = 30, instant = false } = {}) {
  const [count, setCount] = useState(instant ? text.length : 0);

  useEffect(() => {
    if (instant) {
      setCount(text.length);
      return undefined;
    }
    setCount(0);
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setCount(i);
      if (i >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [text, speed, instant]);

  const skip = useCallback(() => setCount(text.length), [text]);

  return { shown: text.slice(0, count), done: count >= text.length, skip };
}
