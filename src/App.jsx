import { useState, useEffect, useId } from 'react'

import './App.css'

function App() {

  const [count, setCount] = useState(0)
  const [ctuu, setCtuu] = useState(0)

  const [personne, setPersonne] = useState({
    nom : 'Bruce',
    prenom : 'Momo',
    age : '23',
  })

  const id = useId()

  useEffect(()=>{
    document.title='compteur dynamique';
    console.log("effet exécuté ");
  }, [count]);
 

  return (
    <div>

            <h1 class="text-3xl font-bold underline">
                Formulaire
            </h1>

            <div className="p-4 text-3xl text-shadow-cyan-600 ">
                <label htmlFor={id} className="block font-medium">
                    Nom d’utilisateur
                </label>
                <input
                    id={id}
                    type="text"
                    className="border rounded p-2 w-full"
                    placeholder="Entrez votre nom"
                />
            </div>

            <hr />
            <br />
           
      
            <h1>Compteur : {count} </h1>
                <div className="card">
                    <button className="border-x-sky-950" onClick={()=>setCount(count+1)}>
                        Incrémenter +1
                    </button>
                    <button onClick={()=>setCount((count)=> count - 2 )}>
                        Décrémenter -1
                    </button>
                    <button onClick={()=>setCount(count*0)}>
                        Rénitialiser
                    </button>
                </div>
            <hr />
            <div>
            <p className='text-2xl border-solid shadow-black'>Nom: {personne.nom}</p>
            <p className='text-2xl border-solid shadow-black'>Prénom: {personne.prenom}</p>
            <p className='text-2xl border-solid shadow-black'>Age: {personne.age}</p>
            </div>

        </div>
  )
}

export default App
