import { useState, useRef, useEffect, useCallback } from 'react';

interface TooltipPosition {
  top: number;
  left: number;
}

export function useTooltip() {
  const [isVisible, setIsVisible] = useState(false);
  const [content, setContent] = useState('');
  const [position, setPosition] = useState<TooltipPosition>({ top: 0, left: 0 });
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showTooltip = useCallback((text: string, element: HTMLElement) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    
    // Small delay before showing
    timeoutRef.current = setTimeout(() => {
      const rect = element.getBoundingClientRect();
      const scrollY = window.scrollY;
      const scrollX = window.scrollX;
      
      setContent(text);
      setPosition({
        // Position slightly above the element
        top: rect.top + scrollY - 10,
        // Center horizontally relative to the element
        left: rect.left + scrollX + (rect.width / 2),
      });
      setIsVisible(true);
    }, 150);
  }, []);

  const hideTooltip = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsVisible(false);
  }, []);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return {
    isVisible,
    content,
    position,
    showTooltip,
    hideTooltip,
  };
}
