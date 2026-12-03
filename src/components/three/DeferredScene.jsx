import React, { useEffect, useRef, useState } from 'react';

const DeferredScene = ({ children, className = '' }) => {
  const ref = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (ready) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: '300px' }
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ready]);

  return (
    <div ref={ref} className={className}>
      {ready ? children : null}
    </div>
  );
};

export default DeferredScene;
