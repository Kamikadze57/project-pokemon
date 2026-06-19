import { useDispatch } from "react-redux";
import { addPokemon } from "../../redux/pokemons/pokemonsSlice";

export const AddPokemonForm = () => {
  const dispatch = useDispatch();
  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.target;
    const name_inp = form.elements.pok_name.value;
    const element_inp = form.elements.pok_element.value;
    if (!name_inp || !element_inp) {
      return;
    }
    dispatch(addPokemon(name_inp, element_inp));
    form.reset();
  };
  return (
    <>
      <form onSubmit={handleSubmit}>
        <h1>Create your pokemAn</h1>
        <label>
          <p>Enter name of your pokemon</p>
          <input name="pok_name" type="text" />
        </label>
        <label>
          <p>Enter element</p>
          <input name="pok_element" type="text" />
        </label>
        <button type="submit">ADD NOW</button>
      </form>
    </>
  );
};
