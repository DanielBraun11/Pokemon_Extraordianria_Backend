import { coleccionUsuarios } from "../Utils"
import bcrypt from "bcryptjs"


export const createUser = async (name:string,password:string) => {


    const comprobar = await coleccionUsuarios().findOne({name});
    if(comprobar) throw new Error ("No es posible tner 2 entrenadores con mismo nombre");

    const contraencripatada = await bcrypt.hash(password,10);

    const result = await coleccionUsuarios().insertOne({
        name,
        password: contraencripatada,
        pokemons: []
    })

    return result.insertedId.toString()
}

export const validateUser = async (name:string,password:string) =>{
    const comprobar = await coleccionUsuarios().findOne({name});
    if(!comprobar) throw new Error ("el nombre es incorrecto.");

    const comprobar2 = await bcrypt.compare(password,comprobar.password)
    if(!comprobar2) throw new Error ("la contraseña es inorrecta");

    return comprobar._id.toString();
}