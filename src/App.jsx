import { useState } from 'react'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      
      <h1>Compteur : {count} </h1>
      <div className="card">
        <button onClick={()=>setCount(count+1)}>
         Incrémenter +1
        </button>
        <button onClick={()=>setCount(count-1)}>
         Décrémenter -1
        </button>
        <button onClick={()=>setCount(count*0)}>
         Rénitialiser
        </button>
        
      </div>
      
    </div>
  )
}

export default App
