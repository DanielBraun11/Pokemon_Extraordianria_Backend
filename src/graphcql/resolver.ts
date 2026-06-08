import { IResolvers } from "@graphql-tools/utils";
import { createUser, validateUser } from "../collections/usercollection";
import { signToken } from "../auth";
import { coleccionOwned, coleccionPokemon, coleccionUsuarios } from "../Utils";
import { ObjectId } from "mongodb";
import { atrapar, crearPokemon, eliminar, mostarTodo, mostrarUno } from "../collections/pokemoncollection";
import { OwnedPokemon, Trainer } from "../types";






export const resolvers: IResolvers ={

    Query: {
        pokemons: async (_,{page,size}) =>{
            return await mostarTodo(page,size);
        },
        pokemon: async  (_,{id}) => {
            return await mostrarUno(id);
        },
        me: async (_,__,{user}) => {
            if (!user) throw new Error ("no has iniciado sesion");
            return {
                _id: user._id,
                name: user.name,
                pokemons: user.pokemons || []
            }
        }
        

    },
    Trainer:{ 
        pokemons: async (parent:Trainer) => {
            const listaPokemons = parent.pokemons || [];
            const objetosPokemons = listaPokemons.map ((id)=> new ObjectId(id));

            return coleccionOwned().find({_id: { $in: objetosPokemons}}).toArray()
        }
    },
    OwnedPokemon: {
        pokemon: async (parent:OwnedPokemon) => {
            const poke = await coleccionPokemon().findOne({_id: new ObjectId(parent.pokemon)});
            if(!poke) throw new Error ("el pokemon no existe");
            return poke;
        }
    },
    
    Mutation:{
        startJourney: async (_,{name,password}) => {
            const result= await createUser(name,password);
            if(!result) return null;

            return signToken(result)


        },
        login: async (_,{name,password}) => {
            const result= await validateUser(name,password);
            if(!result) return null;

            return signToken(result);
        },
        createPokemon: async (_,{name,description,height,weight,types}) => {
            return await crearPokemon(name,description,height,weight,types);

        },
        catchPokemon : async (_,{pokemonId,nickname},{user}) => {
            if(!user) throw new Error ("no has iniciado sesion");

            if(user.pokemons.length>6) throw new Error ("no puedes capturar mas")
            return await atrapar (pokemonId,nickname,user._id)
        },
        freePokemon: async (_,{ownedPokemonId},{user}) =>{
            const result= await eliminar(ownedPokemonId,user._id);
            return result;
        } 


        

    }
}