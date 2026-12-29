import { ReactNode } from 'react';

interface SubmitButtonProps {
  isEnabled: boolean;
  onClick: () => void;
  children: ReactNode;
  className?: string;
}

export const SubmitButton = ({ isEnabled, onClick, children, className = '' }: SubmitButtonProps) => {
  return (
    <button
      id="auth-submit-button"
      type="button"
      onClick={onClick}
      disabled={!isEnabled}
      aria-describedby="auth-submit-button-description"
      className={`w-full py-2 px-4 rounded-md font-medium transition-colors duration-200 ${
        isEnabled ? 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer' : 'bg-gray-300 text-gray-500 cursor-not-allowed'
      } ${className}`}
    >
      {children}
    </button>
  );
};
