import React from "react";
import Greeting from "./Greeting";

function App() {
  return (
    <div className="p-6 flex flex-col gap-6 items-center">
      <Greeting name="James" />
      <Greeting name="Charity" />
      <Greeting name="Beloved" />
    </div>
  );
}

export default App;

