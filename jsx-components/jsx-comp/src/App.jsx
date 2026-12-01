import React from "react";
let App = () => {
  let ui = React.createElement('div', {}, [
    React.createElement('h1',{}, "Hello H1"),
    React.createElement('h2',{}, "Hello H2"),
    React.createElement('h3',{}, "Hello H3")
  ]);
  return ui;
}

export default App;