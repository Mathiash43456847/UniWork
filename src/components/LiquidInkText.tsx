import React from 'react';

interface LiquidInkTextProps {
  text?: string;
  className?: string;
}

export const LiquidInkText: React.FC<LiquidInkTextProps> = ({
  text = 'Your Unified Workspace',
  className = '',
}) => {
  return (
    <div className={`relative inline-flex items-center justify-center text-center select-none max-w-full ${className}`}>
      <style>{`
        @keyframes liquidFlowAnimation {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
        .animate-liquid-text-gradient {
          background-image: linear-gradient(
            120deg,
            #2E6BF6 0%,
            #4D82FF 22%,
            #7CB8FF 45%,
            #ffffff 60%,
            #4D82FF 80%,
            #2E6BF6 100%
          );
          background-size: 280% 280%;
          animation: liquidFlowAnimation 9s ease-in-out infinite;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
      `}</style>

      <span
        className="block font-black tracking-[-0.03em] leading-[1.1] animate-liquid-text-gradient py-1"
        style={{
          fontSize: 'clamp(2.2rem, 5.2vw + 0.8rem, 4.75rem)',
          fontFamily: '"Open Sauce One", "Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif',
        }}
      >
        {text}
      </span>
    </div>
  );
};
