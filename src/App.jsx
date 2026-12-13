import { useState, useCallback, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(8);
  const [number, setNumber] = useState(true);
  const [char, setChar] = useState(false);
  const [pass, setPass] = useState("")

  const passRef = useRef(null)

  const passwordGenerator = useCallback(() => {
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (number) str += "1234567890"
    if (char) str += "!@#$%^&*()_-+=~[]{}|:<>,.?/'"

    let result = ""
    for (let i = 0; i < length; i++) {
      let char = Math.floor(Math.random() * str.length)
      result += str.charAt(char)
    }
    setPass(result)
  }, [length, number, char, setPass,]
  )

  const copyPass = useCallback(() => {
    passRef.current?.select();
    window.navigator.clipboard.writeText(pass)
  }, [pass])

  useEffect(() => {
    passwordGenerator()
  }, [passwordGenerator])


  return (
    <div className="bg-black font-mono h-screen p-4">
      <div className="w-full max-w-md mx-auto shadow-md rounded-lg my-8 bg-gray-700 px-4 py-1">
        <h1 className="text-4xl text-white text-center my-4">Password Generator</h1>
        <div className="flex shadow rounded-lg overflow-hidden mb-4">
          <input type="text" value={pass} className='outline-none w-full py-1 px-3 bg-white' placeholder='Password' readOnly ref={passRef} />
          <button className="outline-none bg-pink-500 text-white px-3 py-0.5 shrink-0" onClick={copyPass}>📋</button>
        </div>
        <div className="flex text-sm gap-x-2">
          <div className="flex items-center gap-x-1">
            <input type="range" min={6} max={100} value={length} onChange={(e) => { setLength(Number(e.target.value)) }} className='cursor-pointer' />
            <label className='text-white mx-2'>Len: {length}</label>

            <input type="checkbox" id="numberInput" checked={number}
              onChange={() => setNumber(prev => !prev)} />
            <label htmlFor="numberInput" className='text-white mr-2'>Numbers</label>

            <input type="checkbox" id="charInput" defaultChecked={char} onChange={() => {
              setChar((prev) => !(prev))
            }} />
            <label className='text-white mr-2'>Characters</label>
          </div>
        </div>
      </div>
    </div >
  )
}

export default App
