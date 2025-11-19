import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Disposable } from './Disposable';

using topLevel = new Disposable('topLevel');

function App() {
  const [count, setCount] = useState(0)
  using render = new Disposable('render');

  useEffect(() => {
    using effect = new Disposable('useEffect');
    // if you use the disposable, then react-compiler bails on the whole component I think.
    // That leaves the `using` syntax intact. But if react-compiler runs, disposal does not happen.
    // effect.useIt();
  }, []);

  return (
    <>
    </>
  )
}

export default App
