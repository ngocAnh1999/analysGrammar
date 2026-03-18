import { useState, useEffect } from 'react';

const TOKEN_KEY = 'openai_api_key';

export function useOpenAIToken() {
  const [token, setToken] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const storedToken = localStorage.getItem(TOKEN_KEY);
    if (storedToken) {
      setToken(storedToken);
    } else {
      setIsModalOpen(true);
    }
  }, []);

  const saveToken = (newToken: string) => {
    localStorage.setItem(TOKEN_KEY, newToken);
    setToken(newToken);
    setIsModalOpen(false);
  };

  const removeToken = () => {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setIsModalOpen(true); // Open modal immediately when token is removed
  };

  return {
    token,
    saveToken,
    removeToken,
    isModalOpen,
    setIsModalOpen,
  };
}
