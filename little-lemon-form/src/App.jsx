import { useState } from 'react'

import './App.css'

function App() {
  const [score, setScore] = useState("10")
  const [comment, setComment] = useState("")
  const handleSubmit = (e) => {
    e.preventDefault();
    if(Number(score) <= 5 && comment.length <= 10){
      alert("Please provide a comment explainig why the experience was poor. ")
      return;
    } 
    console.log('Form submitted')
    {/* Reset values */}
    setComment('')
    setScore("10")
  }
{/* Main goal to make a form in which users can evaluate from 0 - 10 and feedback of the food. */}
  return (
    <div className="App">
      <form onSubmit={handleSubmit}>
        <fieldset>
          <h2>Feeback form</h2>
          <div className="field">
            <label htmlFor="score">Score: {score} ⭐️</label>
            <input 
            type="range" min="0" max="10" value={score} 
            onChange={e => setScore(e.target.value) } />
          </div>
          <div>
            <label htmlFor="comment" className='field'>Comment</label>
            <textarea value={comment} onChange ={e => setComment(e.target.value)}/>
          </div>
          <button type='submit'>Submit</button>
        </fieldset>
      </form>
    </div>
  )
}

export default App
