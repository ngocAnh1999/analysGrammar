import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

interface TooltipProps {
  isVisible: boolean;
  content: string;
  position: { top: number; left: number };
}

export function Tooltip({ isVisible, content, position }: TooltipProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  if (!mounted || !isVisible || !content) return null;

  return createPortal(
    <div
      className="absolute z-50 px-3 py-2 text-sm font-medium text-white bg-slate-900 rounded-lg shadow-lg pointer-events-none transition-opacity duration-200"
      style={{
        top: position.top,
        left: position.left,
        transform: 'translate(-50%, -100%)', // Center horizontally, place above target
        opacity: isVisible ? 1 : 0,
      }}
    >
      {content}
      <div 
        className="absolute bottom-[-6px] left-[50%] w-3 h-3 bg-slate-900"
        style={{ transform: 'translateX(-50%) rotate(45deg)' }}
      ></div>
    </div>,
    document.body
  );
}
