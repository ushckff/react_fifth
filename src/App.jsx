import "./App.css";
import AccessMessage from "./AccessMessage";

function App() {
  let age = prompt("Ваш возраст?");
  return (
    <>
      <AccessMessage age={age} />
    </>
  );
}

export default App;
