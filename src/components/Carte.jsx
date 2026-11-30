import { useState } from "react"

function Cartes ({nom, arrondissement, typeEtablissement, adressePostale}) {
    const [ouvert, setOuvert]= useState(false)
    
    const repond = () => {setOuvert(!ouvert)
        console.log(nom, arrondissement, typeEtablissement)
        
    }
    return(
        <li className="carte-defibrillateur">
            <h3>{nom}</h3>
            <p>Arrondissement : {arrondissement}</p>
            <p>typeEtablissement: {typeEtablissement}</p>
            <button onClick={repond}>
                {ouvert ? "fermer" : "ouvert"}
            </button>
            {ouvert && <p>{adressePostale}</p>}
            
        </li>
        
    )
}
export default Cartes
