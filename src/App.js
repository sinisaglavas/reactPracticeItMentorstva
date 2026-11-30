import './style.css'
import Products from './Components/Products'
import React, { useState } from "react";

let name = 'Sinisa'; // ova varijabla vise ne radi posle uvodjenja stejta (useState)

function clickOnButton() {
    console.log('Works');
}

function App() {

    let [name, setName] = useState('Hello world'); // 'use' -> Hook

    let [tax, setTax] = useState(20);

  return (
      <>
          <Products tax= { tax } />

          <input type="text" placeholder="input tax" onInput={ (e) => setTax(e.target.value) }/>
          <button onClick={ clickOnButton }>{ name }</button>
          <input type="text" onInput={ (e) => setName(e.target.value) }/>
      </>
  )
}

export default App;