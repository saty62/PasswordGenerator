import { useCallback, useState, useEffect, useRef } from 'react'
import './App.css'
// useState → to manage state variables (like password length, checkboxes, password itself).

// useEffect → to automatically update password when user changes settings.

// useRef → to create a reference to the input box (so we can focus/select it programmatically).

// useCallback → to memoize functions (avoid unnecessary re-creations and re-renders).

// './App.css' → for styling using Tailwind classes

function App() {
  const [length, setLength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [charAllowed, setCharAllowed] = useState(false)
  const [password, setPassword] = useState('')

  const passwordRef = useRef(null)
//The function is wrapped in useCallback so React remembers it and doesn’t recreate the function every render, unless one of [length, numberAllowed, charAllowed] changes.
  const generatePassword = useCallback(() => {
    let pass = ''
    let str = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'

    if (numberAllowed) str += '0123456789'
    if (charAllowed) str += '!@#$%^&*()_+'

    for (let i = 1; i <= length; i++) {
      const index = Math.floor(Math.random() * str.length)
      pass += str.charAt(index)
    }

    setPassword(pass)
  }, [length, numberAllowed, charAllowed])

  //  Copy password to clipboard
//   window.navigator.clipboard.writeText(password)
// → Copies the password string to system clipboard.

// passwordRef.current?.select()
// → Selects the text inside the password box (for visual feedback).

// ?. means “optional chaining” → it won’t crash if passwordRef.current is null.
  const copyPasswordToClipboard = useCallback(() => {
    window.navigator.clipboard.writeText(password)
    passwordRef.current?.select()
  }, [password])
//useEffect() runs after each render when dependencies change.

// So when the user:

// moves the range slider (length changes),

// toggles “Numbers” or “Characters” checkboxes,

// → the effect triggers generatePassword() automatically.

// This ensures password always updates in real time.
  //  Regenerate whenever options change
  useEffect(() => {
    generatePassword()
  }, [length, numberAllowed, charAllowed, generatePassword])

  return (
    <div className='w-full max-w-md mx-auto shadow-md rounded-lg py-3 my-8 bg-gray-800 text-orange-500'>
      <h1 className='text-white text-center my-3 text-lg font-bold'>Password Generator</h1>

      <div className='flex shadow rounded-lg overflow-hidden mb-4'>
        <input
          type='text'
          value={password}
          className='outline-none w-full py-1 px-3'
          placeholder='Password'
          readOnly
          ref={passwordRef}
        />
        <button
          onClick={copyPasswordToClipboard}
          className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'
        >
          Copy
        </button>
      </div>

      <div className='flex text-sm gap-x-2'>
        <div className='flex items-center gap-x-1'>
          <input
            type='range'
            min={6}
            max={100}
            value={length}
            className='cursor-pointer'
            onChange={(e) => setLength(e.target.value)}
          />
          <label>Length: {length}</label>
        </div>

        <div className='flex items-center gap-x-1'>
          <input
            type='checkbox'
            checked={numberAllowed}
            onChange={() => setNumberAllowed((prev) => !prev)}
          />
          <label>Numbers</label>
        </div>

        <div className='flex items-center gap-x-1'>
          <input
            type='checkbox'
            checked={charAllowed}
            onChange={() => setCharAllowed((prev) => !prev)}
          />
          <label>Characters</label>
        </div>
      </div>
    </div>
  )
}

export default App
