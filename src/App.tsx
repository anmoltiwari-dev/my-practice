import "./App.css";
import ButtonBox from "./machine-coding/ButtonBox";
import HoverOverBox from "./machine-coding/HoverOverBox";
import { withCounter } from "./machine-coding/WithCounter";

function App() {
  const EnhancedButtonBox = withCounter(ButtonBox);
  const EnhancedHoverOverBox = withCounter(HoverOverBox);
  return (
    <>
      <EnhancedButtonBox />
      <EnhancedHoverOverBox />
    </>
  );
}

export default App;
