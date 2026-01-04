import React, { useState } from 'react'
import './App.css'
function Counter() {
  const [val, setVal] = useState(0);
  const [inputData, setInputData] = useState(0);


  return (
    <div className='parent'>
      <h1>React Counter</h1>
      <p className='subtitle'>ES6, 5 components</p>
      <div className='box'>
        <h2>{val}</h2>
        <button className='reset' onClick={() => {
          setVal(0)
        }}
        >reset</button>
        <div className='buttons'>
          <button onClick={() => setVal(prev => prev + 5)}>
            Add 5
          </button>
          <button onClick={() => setVal(prev => prev - 5)}>
            Subtract 5
          </button>
        </div>
        
        <br />
        <div className='btn'>
        <input
          type="text"
          value={inputData}
          onChange={(e) => setInputData(Number(e.target.value))}
          placeholder="Enter value"
        />

        <button
          onClick={() => {
            setVal(val + inputData)
            setInputData(0)
          }}
        >
          +
        </button>

        <button
          onClick={() => {
            setVal(val - inputData)
            setInputData(0)
          }}
        >
          -
        </button>
        </div>
        <p><i>(Psst, you can change this value)</i></p>
      </div>
    </div>
  )
}

export default Counter
