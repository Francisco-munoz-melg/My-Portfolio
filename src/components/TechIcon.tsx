// src/components/TechIcon.tsx
import StackIcon from "tech-stack-icons";

// Define the types for your component's props
interface TechIconProps {
  name: string;
  className?: string; // The '?' makes the prop optional
  variant?: 'light' | 'dark' | 'grayscale';
}

// Tell the function to use these props
export default function TechIcon({ name, className, variant }: TechIconProps) {
  return (
    <StackIcon 
      name={name} 
      className={className}
      variant={variant} 
    />
  );
}