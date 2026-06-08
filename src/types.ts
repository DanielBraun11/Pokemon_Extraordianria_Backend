import { ObjectId } from "mongodb"



export enum PokemonType{
NORMAL ="NORMAL",
FIRE = "FIRE",
WATER = "WATER",
ELECTRIC = "ELECTRIC",
GRASS = "GRASS",
ICE = "ICE",
FIGHTING = "FIGTHING",
POISON = "POISON",
GROUND = "GROUND",
FLYING = "FLYING",
PSYCHIC = "PSYCHIC",
BUG = "BUG",
ROCK = "ROCK",
GHOST = "GHOST",
DRAGON = "DRAGON"
}

export type  Trainer= {
    id?:ObjectId,
    name:string,
    password:string,
    pokemons:string[]
}

export type Pokemon ={
    id?:ObjectId,
    name:string,
    description:string,
    height:number,
    weight:number,
    types:PokemonType[]
}

export type OwnedPokemon = {
    _id?: ObjectId,
    pokemon:string,
    nickname?:string,
    attack: number,
    defense: number,
    speed: number,
    special: number,
    level:number
}