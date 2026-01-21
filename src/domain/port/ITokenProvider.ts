export interface  ITokenPayload{
     userId: string,
     roles: string[]
}
export interface ITokenProider{
     signAccessToken(payload:ITokenPayload):Promise<string>
     signRefreshToken(payload:ITokenPayload):string
     verifyAccessToken(token:string):Promise<ITokenPayload>

}