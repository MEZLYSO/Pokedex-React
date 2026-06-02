import { useState, useEffect, useContext } from 'react'
import { MoonLoader } from 'react-spinners'
import { PageContext } from '../context/PageContext'

function Card({ url, name, noPokemon, pokemon }) {

  const [image, setImage] = useState()
  const { setPokemonSeleccionado } = useContext(PageContext)

  const getImage = async (url) => {
    try {
      const resp = await fetch(url)
      const data = await resp.json()
      setImage(data.sprites.front_default)
    } catch (err) {
      console.error(err.message);
    }
  }

  useEffect(() => {
    getImage(url)
  }, [])


  return (
    <li
      onClick={() => { setPokemonSeleccionado(pokemon) }}
      className="transition duration-300 hover:scale-104 h-[180px] w-[150px] mb-12">
      {image ? (<img className="w-[200px] h-[180px] mb-[-45px]" src={image} alt="" />) : (<MoonLoader className='m-auto' />)}
      <div className="bg-slate-600 text-white p-2 pt-10 shadow-sm shadow-black rounded">
        <p className='text-yellow-200 font-bold text-xl'>#{noPokemon}</p>
        <h2 className='text-center font-bold text-xl capitalize'>{name}</h2>
      </div>
    </li>
  )
}

export default Card
