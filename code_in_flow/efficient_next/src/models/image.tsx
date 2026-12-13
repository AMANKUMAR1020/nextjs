export interface Img {
    description: string,
    user:{
        username: string,
    },
    urls:{
        raw:string,
    },
    width:number,
    height:number,
}


export interface User{
    username:string,
    first_name: string,
    last_name: string,
}