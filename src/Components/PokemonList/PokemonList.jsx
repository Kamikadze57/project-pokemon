import { useSelector } from "react-redux";
import { getPokemons } from "../../redux/pokemons/pokemonsSelecetor";
import { PokemonItem } from "../PokemonItem/PokemonItem";

export const PokemonList = () => {
  const pokemons = useSelector(getPokemons);
  return (
    <>
      <ul>
        {pokemons.map((pokemon) => (
          <PokemonItem key={pokemon.id} pokemon={pokemon} />
        ))}
      </ul>
    </>
  );
};
