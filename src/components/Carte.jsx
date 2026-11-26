function Cartes ({nom, arrondissement}) {
    const repond = () => {
        console.log(nom, arrondissement)
    }
    return(
        <li className="carte-defibrillateur">
            <h3>{nom}</h3>
            <p>Arrondissement : {arrondissement}</p>
            <button onClick={repond}>je reponds</button>
        </li>
        
    )
}
export default Cartes
