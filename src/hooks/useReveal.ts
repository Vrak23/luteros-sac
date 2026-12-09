import { useRef } from 'react';

export function useReveal<T extends HTMLElement = HTMLElement>() {
  const ref = useRef<T | null>(null);

  return {
    ref,
    className: 'reveal-ready reveal-visible',
  };
}
