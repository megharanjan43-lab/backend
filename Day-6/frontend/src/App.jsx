import { use, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import axios from "axios"


function App() {
  const [notes, setNotes] = useState([
    // {
    //   title:"tilte 1",
    //   description:"description 1"
    // },
    // {
    //   title :"title 2",
    //   description:"description 2"
    // }
    // ,{
    //   title:"title 3",
    //   description:"description 3",
    // },
    // {
    //   title:"title 4",
    //   description:"description 4"
    // }
  ])
  axios.get('http://localhost:3000/api/notes').then((res)=>{
    
    setNotes(res.data.notes)
  })
  return (
    <>
    <div className="notes">
      {
        notes.map(note=>{
          return <div className = "note">
            <h1>{note.title}</h1>
            <p>{note.description}</p>
            </div> 
        })
      }
    </div>
    </>
  )
}

export default App
