import { ObjectId } from "mongodb";
import { PokemonType } from "../types";
import { coleccionOwned, coleccionPokemon, coleccionUsuarios } from "../Utils";

const randomStat = () => Math.floor(Math.random() * 100) + 1;


export const  crearPokemon = async (name:string,description:string,height:number,weight:number, types: PokemonType[]) => {
    const result = await coleccionPokemon().insertOne({
        name,
        description,
        height,
        weight,
        types,
    })

    return await coleccionPokemon().findOne({_id: result.insertedId})
}

export const mostarTodo = async (page:number,limit:number) => {
    if(limit===0|| limit==undefined){limit=10}
    if(page===0|| page == undefined){page=1};
    const skip= (page-1)*limit;
    return await coleccionPokemon().find().skip(skip).limit(limit).toArray()
}

export const mostrarUno = async (id:string) =>{
    return await coleccionPokemon().findOne({_id : new ObjectId(id)})
}

export const atrapar = async (pokemonId: string, nickname:string, userId:string) => {
     const comprobar = await coleccionPokemon().findOne({_id: new ObjectId(pokemonId) });
     if(!comprobar ) throw new Error ("El pokemon no existe");

     const result =await coleccionOwned().insertOne({
        pokemon:pokemonId,
        nickname,
        attack:randomStat(),
        defense: randomStat(),
        speed:randomStat(),
        special: randomStat(),
        level:randomStat()

     })
     await coleccionUsuarios().updateOne({_id: new ObjectId(userId)},{
        $push: {pokemons:result.insertedId.toString()}
     })

     return await coleccionOwned().findOne({_id: new ObjectId(result.insertedId)})
}

export const eliminar = async (ownedId: string, userId: string) => {
  
  await coleccionOwned().deleteOne({_id: new ObjectId(ownedId)})
  return await coleccionUsuarios().findOne({ _id: new ObjectId(userId) });
};