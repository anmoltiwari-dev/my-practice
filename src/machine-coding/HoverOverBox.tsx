interface CounterProps {
  count: number;
  setCount: (count: number) => void;
  increment: () => void;
}

const HoverOverBox: React.FC<CounterProps> = ({ count, increment }) => {
  return (
    <button
      onMouseOver={() => {
        increment();
      }}
    >
      Hovered {count} times
    </button>
  );
};

export default HoverOverBox;
