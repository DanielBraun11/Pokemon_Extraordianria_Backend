import dotenv from 'dotenv';
import jwt from "jsonwebtoken";
import { getDB } from "./db/mongodb"
import { ObjectId } from 'mongodb';

dotenv.config()


const SUPER_SECRETO = process.env.SUPER_SECRETO;

type TokenPayload = {
    userId: string;
}


export const signToken = (userId: string) => jwt.sign({ userId }, SUPER_SECRETO!, { expiresIn: "1h" });


export const verifyToken = (token: string): TokenPayload | null => {
    try{
        return jwt.verify(token, SUPER_SECRETO!) as TokenPayload;
    }catch (err){
        return null;
    }
};

export const getUserFromToken = async (token: string) => {
    const payload = verifyToken(token);
    if(!payload) return null;
    const db = getDB();
    return await db.collection("Usuarios").findOne({
        _id: new ObjectId(payload.userId)
    })
}
