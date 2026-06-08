import { getDB } from "./db/mongodb";
import { OwnedPokemon, Pokemon, Trainer } from "./types";


export const coleccionUsuarios=() => getDB().collection<Trainer>("Usuarios");
export const coleccionPokemon=() => getDB().collection<Pokemon>("coleccionPokemon");
export const coleccionOwned=() => getDB().collection<OwnedPokemon>("collectionOwned")
