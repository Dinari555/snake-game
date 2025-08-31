import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface AnimatedButtonProps extends React.ComponentProps<typeof Button> {
  children: React.ReactNode;
  ripple?: boolean;
}

export const AnimatedButton = ({ 
  children, 
  className,
  ripple = true,
  ...props 
}: AnimatedButtonProps) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      <Button
        className={cn(
          "relative overflow-hidden transition-smooth",
          "hover:shadow-large active:shadow-medium",
          "before:absolute before:inset-0 before:bg-white/20 before:translate-x-[-100%] before:transition-transform before:duration-700",
          ripple && "hover:before:translate-x-[100%]",
          className
        )}
        {...props}
      >
        {children}
      </Button>
    </motion.div>
  );
};