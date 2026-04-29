import { useState, useEffect } from 'react';

export function useLocalStorage(key, initialValue) {
  // Inicializar o estado com o valor do localStorage ou o initialValue
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error('Erro ao ler do localStorage', error);
      return initialValue;
    }
  });

  // Atualizar o localStorage sempre que o state mudar
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error('Erro ao salvar no localStorage', error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}
