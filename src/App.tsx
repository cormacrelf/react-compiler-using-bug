import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Disposable } from './Disposable';


// --- React Compiler Bug Repro ---
// This 'using' at the top level is preserved (not transformed), so disposal works as expected.
using topLevel = new Disposable('topLevel');


function App() {
  const [count, setCount] = useState(0)

  // This 'using' is incorrectly transformed by react-compiler to just 'new Disposable(...)',
  // so disposal does NOT happen. It should be transformed to a const/let binding.
  using render = new Disposable('render');

  useEffect(() => {
    // This 'using' is also incorrectly transformed.
    using effect = new Disposable('useEffect');

    // --- WORKAROUND ---
    // Uncommenting the next line makes react-compiler skip the component,
    // so all disposals work as expected (no transform occurs):
    // effect.useIt();
  }, []);

  return (
    <>
      <div>Open the console to see which Disposables are disposed.</div>
      <div>Expected: All three (topLevel, render, useEffect) should be disposed.</div>
      <div>Actual: Only one is disposed if react-compiler transforms the code.</div>
      <div>Uncomment effect.useIt() in useEffect to see the workaround.</div>
    </>
  )
}

export default App
