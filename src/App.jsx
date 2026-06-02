import Header from './components/Header'
import InfoPokemons from './pages/InfoPokemons'
import ListaPokemons from './pages/ListaPokemons'
import{ useState } from 'react'
import {PageContext} from './context/PageContext'

function App() {
  
  const [pokemonSeleccionado, setPokemonSeleccionado] = useState(null)

  return (  
    <>
        <Header />
        <PageContext.Provider value={{pokemonSeleccionado, setPokemonSeleccionado}}>
          {pokemonSeleccionado ? 
          <InfoPokemons/>: 
          <ListaPokemons/>
        }
        </PageContext.Provider>
    </>
  )
}

export default App
