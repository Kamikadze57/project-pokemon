import { useState } from 'react'
import './App.css'
import { AddPokemonForm } from './Components/AddPokemonForm/AddPokemonForm'
import { PokemonList } from './Components/PokemonList/PokemonList'

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
    <AddPokemonForm/>
    <PokemonList/>
    </>
  )
}

export default App
