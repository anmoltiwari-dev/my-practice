import { useState } from "react";

export const withCounter = (WrappedComponent: React.FC<any>) => {
  const [count, setCount] = useState(0);
  return (
    <WrappedComponent
      count={count}
      setCount={setCount}
      increment={() => setCount(count + 1)}
    />
  );
};
