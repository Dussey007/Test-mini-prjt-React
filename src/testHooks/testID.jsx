import {useId } from 'react'

function testID(){

    const id = useId()



    return (
        <div>
             <h1 class="text-3xl font-bold underline">
                formulaire
            </h1>
            <div className="p-4">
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
        </div>
    )
}
export default testID;