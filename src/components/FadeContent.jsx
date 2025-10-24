
import React from 'react';
import { useInView } from 'react-intersection-observer';

const FadeContent = ({
  children,
  duration = 1000,
  blur = true,
  easing = 'ease-out',
  initialOpacity = 0
}) => {
  const { ref, inView } = useInView({
    triggerOnce: false, 
    threshold: 0.1,     
  });


  const style = {
    transition: `opacity ${duration}ms ${easing}, filter ${duration}ms ${easing}`,
    
    opacity: inView ? 1 : initialOpacity,
    filter: blur ? (inView ? 'blur(0px)' : 'blur(5px)') : 'none',
  };

  return (

    <div ref={ref} style={style}>
      {children}
    </div>
  );
};

export default FadeContent;