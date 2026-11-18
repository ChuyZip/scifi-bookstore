import { useEffect, useState } from 'react';

// Igual que useState, pero guarda el valor en localStorage.
// Se usa para el progreso de lectura (US-07), los ajustes del lector (US-08),
// el perfil (US-09) y las colecciones propias (US-10).
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key);
      return stored !== null ? JSON.parse(stored) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // localStorage puede no estar disponible (modo privado, cuota llena): se ignora.
    }
  }, [key, value]);

  return [value, setValue];
}
