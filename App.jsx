import React, { useState } from 'react'

function App() {
  const [theme,settheme]=useState("white");
  const toogleTheme=()=>{
    settheme(theme==="white" ?"Dark":"white" )
  };
  const containerStyle={
    minHeight:"100vh",
    padding:"20px",
    backgroundColor:theme ==="white" ? "#222":"#fff",
    color:theme === "Dark" ? "#030303":"#ffff"
  }
  return (
    <div style={containerStyle}>
      <h1>Theme Toggle Example</h1>
      <p>Click the button to switch Light and Dark Mode</p>
      <button onClick={toogleTheme}>switch to {theme ==="white" ?"white" :"Dark"}  mode</button>
      <div style ={{marginTop:"20px"}}></div>
      <p>Text color also changes according to the selected theme</p>
    </div>
  );
}

export default App
