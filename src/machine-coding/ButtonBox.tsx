const ButtonBox = ({
  count,
  increment,
}: {
  count: number;
  increment: () => void;
}) => {
  return <button onClick={increment}>Clicked {count} times</button>;
};

export default ButtonBox;
