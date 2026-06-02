import React, { useContext, useEffect, useState } from 'react'
import BarStat from '../components/BarStat'
import { MoonLoader } from 'react-spinners'
import { PageContext } from '../context/PageContext'

const typeColors = {
  fire: 'bg-orange-500',
  water: 'bg-blue-500',
  grass: 'bg-green-500',
  electric: 'bg-yellow-400 text-black',
  psychic: 'bg-pink-500',
  ice: 'bg-cyan-400',
  dragon: 'bg-indigo-600',
  dark: 'bg-gray-800',
  fairy: 'bg-pink-300',
  normal: 'bg-gray-400',
  fighting: 'bg-red-700',
  flying: 'bg-sky-400',
  poison: 'bg-purple-600',
  ground: 'bg-amber-600',
  rock: 'bg-stone-500',
  bug: 'bg-lime-600',
  ghost: 'bg-violet-700',
  steel: 'bg-slate-500',
}

const typeHexColors = {
  fire: '#f97316',
  water: '#3b82f6',
  grass: '#22c55e',
  electric: '#facc15',
  psychic: '#ec4899',
  ice: '#22d3ee',
  dragon: '#4f46e5',
  dark: '#1f2937',
  fairy: '#f9a8d4',
  normal: '#9ca3af',
  fighting: '#b91c1c',
  flying: '#38bdf8',
  poison: '#9333ea',
  ground: '#d97706',
  rock: '#78716c',
  bug: '#65a30d',
  ghost: '#7c3aed',
  steel: '#64748b',
}

const InfoPokemons = () => {
  const { setPokemonSeleccionado, pokemonSeleccionado } = useContext(PageContext)
  const [pokemonData, setPokemonData] = useState(null)
  const noPokemon = pokemonSeleccionado.url.split("/").slice(-2)[0]

  const getDataPokemons = async (name) => {
    try {
      const resp = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)
      const data = await resp.json()
      setPokemonData(data)
    } catch (err) {
      console.error(err.message)
    }
  }

  useEffect(() => {
    getDataPokemons(pokemonSeleccionado.name)
  }, [])

  const primaryTypeColor = typeHexColors[pokemonData?.types?.[0]?.type?.name] ?? '#ef4444'

  return (
    <div className="px-2 pb-10">
      <button
        className='transition duration-300 shadow-black hover:shadow-sm hover:scale-110 bg-yellow-400 font-bold px-5 py-1 rounded-full mx-3 my-3'
        onClick={() => setPokemonSeleccionado(null)}
      >
        Regresar
      </button>

      <div className="w-full flex flex-row justify-center items-start gap-2 sm:gap-8 mt-4">

        <div className='relative w-[60%] sm:w-1/3 flex flex-col items-center'>
          <p className="text-2xl sm:text-5xl font-bold self-start ml-1 sm:ml-4">#{noPokemon}</p>

          <div className='relative w-full max-w-[150px] sm:max-w-[320px] aspect-square mx-auto mt-2'>
            <div
              className='absolute inset-0 rounded-[100%]'
              style={{ backgroundColor: primaryTypeColor }}
            />
            <div className='absolute inset-0 flex items-center justify-center'>
              {pokemonData?.sprites?.front_default ? (
                <img
                  className="w-[80%] h-auto object-contain relative z-10"
                  src={pokemonData.sprites.versions["generation-v"]["black-white"].animated.front_default}
                  alt={pokemonData?.name ?? pokemonSeleccionado?.name}
                />
              ) : (
                <MoonLoader className='mx-auto' size={30} />
              )}
            </div>
          </div>

          <div className="relative z-20 w-full -mt-8 sm:-mt-13 shadow-black shadow-md bg-white rounded-2xl p-2 sm:p-8">
            <p className='text-center pb-1 sm:pb-6 capitalize font-bold text-base sm:text-3xl'>{pokemonSeleccionado?.name}</p>
            <div className='flex flex-col gap-1 sm:gap-2'>
              {pokemonData?.stats?.map((stat, i) => {
                return (
                  <React.Fragment key={stat?.stat?.name || i}>
                    <p className='text-sm sm:text-xl capitalize'>
                      {stat?.stat?.name}:{stat?.stat?.base_stat}
                    </p>
                    <BarStat statValue={stat?.base_stat} />
                  </React.Fragment>
                )
              })}
            </div>
          </div>
        </div>

        <div className='flex flex-col gap-2 sm:gap-4 pt-[60px] sm:pt-[120px]'>
          <div>
            <h3 className='font-bold text-xs sm:text-lg mb-1 sm:mb-2'>Tipos:</h3>
            <div className='flex flex-col sm:flex-row gap-1 sm:gap-2'>
              {pokemonData?.types?.map((t, i) => (
                <p
                  className={`${typeColors[t.type?.name] ?? 'bg-gray-400'} text-white font-semibold px-2 sm:px-4 py-1 sm:py-2 rounded-lg text-xs sm:text-base text-center`}
                  key={t.type?.name ?? i}
                >
                  {t.type?.name}
                </p>
              ))}
            </div>
          </div>
          <div>
            <p className='text-xs sm:text-xl'>Peso: {pokemonData?.weight ? `${pokemonData.weight / 10} kg` : '—'}</p>
          </div>
        </div>

      </div>
    </div>
  )
}

export default InfoPokemons
