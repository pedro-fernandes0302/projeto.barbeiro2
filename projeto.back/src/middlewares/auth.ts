import { Request,Response, NextFunction } from 'express'
import jwt, { JwtPayload } from 'jsonwebtoken'  


function autenticarToken(req:RequestComBarbeiro, res:Response, next:NextFunction) {
    const authHeader = req.headers.authorization;
    
    if(!authHeader){
        return res.status(401).json({mensagem:'login não feito direito'})
    }
    const parte = authHeader.split('Bearer ')
    const token = parte[1]
    
    try {
        const validado = jwt.verify(token as string,process.env.JWT_SECRET as string)as JwtPayload;
        req.barbeiroId = validado.id;
        
        
        next();
    }
    
    catch (erro){
        return res.status(401).json({mensagem:'Token invalido'})
    }
    
}

export default autenticarToken
export interface RequestComBarbeiro extends Request {
  barbeiroId?: number;
}