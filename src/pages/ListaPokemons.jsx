import { useState, useEffect } from 'react' // Quitamos 'use' que no se usaba
import { MoveRight, Search } from 'lucide-react'
import Card from '../components/Card'

const URL = "https://pokeapi.co/api/v2/pokemon/"

function ListaPokemons() {
  const [pokemons, setPokemons] = useState([])
  const [next, setNext] = useState(null)
  const [listaPokemons, setListaPokemons] = useState([])

  const getPokemons = async (url) => {
    try {
      const resp = await fetch(url)
      const data = await resp.json()
      setPokemons([...pokemons, ...data.results])
      setListaPokemons([...pokemons,...data.results])
      setNext(data.next)
    } catch (err) {
      console.error("Error cargando pokémons:", err.message)
    }
  }

  const buscarPokemon = (e) => {
    const valor = e.target.value.toLowerCase().trim()
    const filtrados = pokemons.filter(pokemon => pokemon.name.includes(valor))
    setListaPokemons(filtrados)
    if(valor === "") setListaPokemons(pokemons)
  }

  useEffect(() => {
    getPokemons(URL)
  }, [])

  return (
    <section className="p-4">
      <div className='flex justify-center mb-5'>
        <form onSubmit={(e) => e.preventDefault()} className="flex border border-red-900 p-2 items-center rounded-lg">
          <input
            onChange={buscarPokemon}
            type="text"
            placeholder="Buscar pokemon..."
            className='outline-none px-2'
          />
          <Search className="text-gray-500" />
        </form>
      </div>
      <ul className="flex flex-wrap w-full gap-5 justify-center">
        {
          listaPokemons.map((pokemon,index) => {
            const id = pokemon.url.split("/").slice(-2)[0]
            return (
              <Card
                key={id}
                url={pokemon.url}
                name={pokemon.name}
                noPokemon={id}
                pokemon={pokemon}
              />
            )
          })
        }
      </ul>

      <div className="flex w-full justify-center my-10">
        {next && (
          <button
            onClick={() => getPokemons(next)}
            className="px-5 py-2 flex bg-yellow-500 hover:bg-yellow-600 disabled:bg-gray-300 rounded-xl gap-2 transition-colors items-center">
            Mostrar más<MoveRight />
          </button>
        )}
      </div>
    </section>
  )
}

export default ListaPokemons
