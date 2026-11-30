import Cartes from './components/Carte'
import Entete from './components/Entete'
import Footer from './components/Footer'
import './App.css'
import {donnees} from './donnees'


function afficherCarte(etablissement) {
  return (
    <Cartes nom={etablissement.nom} arrondissement={etablissement.arrondissement} typeEtablissement={etablissement.typeEtablissement} adressePostale={etablissement.adressePostale}/>
  )

}

function App() {
  console.log(donnees)
  const etablissement = donnees[0];

  return (
    <>
    
    <Entete/>
    
    <section className='cartes'>
      {donnees.map(afficherCarte)}
    </section>
    
    <Footer/>

      
    </>
  )
}

export default App

