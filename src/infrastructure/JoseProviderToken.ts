import * as jose from "jose";
import { ITokenPayload, ITokenProider } from "../domain/port/ITokenProvider";
import { randomBytes } from "crypto";

export  class JoseProviderToken implements ITokenProider {
    private readonly secret:Uint8Array;
    constructor(){
         this.secret = new TextEncoder().encode(process.env.JWT_SECRET || "secret")

    }

    async signAccessToken(payload: ITokenPayload): Promise<string> {
         return await new jose.SignJWT({...payload})
         .setProtectedHeader({alg:"HS256"})
         .setIssuedAt()
         .setExpirationTime("2h")
         .sign(this.secret)
    }
    signRefreshToken(payload: ITokenPayload): string {
        return randomBytes(32).toString("hex");
    }
    async verifyAccessToken(token: string): Promise<ITokenPayload> {
        try {
            const { payload } = await jose.jwtVerify(token, this.secret);
            return payload as unknown as ITokenPayload;
        } catch (error) {
            throw new Error('Invalid or expired token');
        }
    }

}