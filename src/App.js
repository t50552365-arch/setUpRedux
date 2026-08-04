import { Button } from "reactstrap";
import "./App.css";
import { useSelector, useDispatch } from "react-redux";
function App() {
  const count = useSelector((state) => state.count);
  const dispatch = useDispatch();
  return (
    <>
      <p>Count: {count}</p>
      <Button onClick={() => dispatch({ type: "Increment" })}>Increment</Button>
      <Button onClick={() => dispatch({ type: "Decrement" })}>Decrement</Button>
    </>
  );
}

export default App;
