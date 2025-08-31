import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';

interface AnimatedCardProps extends React.ComponentProps<typeof Card> {
  children: React.ReactNode;
  delay?: number;
  hover3D?: boolean;
  glass?: boolean;
}

export const AnimatedCard = ({ 
  children, 
  delay = 0, 
  hover3D = false,
  glass = false,
  className = '',
  ...props 
}: AnimatedCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={{ 
        scale: 1.02,
        ...(hover3D && {
          rotateX: -5,
          rotateY: 5,
          boxShadow: "0 20px 40px hsl(221 83% 53% / 0.15), 0 10px 20px hsl(271 81% 56% / 0.1)"
        })
      }}
      transition={{
        delay,
        duration: 0.6,
        ease: [0.6, -0.05, 0.01, 0.99],
      }}
      style={{ transformStyle: 'preserve-3d' }}
    >
      <Card 
        className={`transition-smooth ${glass ? 'glass' : ''} ${className}`}
        {...props}
      >
        {children}
      </Card>
    </motion.div>
  );
};