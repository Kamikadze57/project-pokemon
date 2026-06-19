export const PokemonItem = ({pokemon}) => {
  return (
    <>
    <li>
        <h6>{pokemon.pok_name}</h6>
        <p>{pokemon.pok_element}</p>
    </li>
    </>
  )
}