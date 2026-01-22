// src/components/Button/Button.tsx
type ButtonProps = {
  label: string;
};

export const Button = ({ label }: ButtonProps) => {
  return <button>{label}</button>;
};
