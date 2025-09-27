import React from 'react'
import Radio from './components/Radio'
import "../src/App.scss"

const App = () => {
  return (
    <>
      <div className='app'>
        <h1>Super-Duper Radio Player</h1>
        <h2>Pick a genre, choose a station, start listening </h2>
        <Radio />
      </div>
    </>
  )
}

export default App