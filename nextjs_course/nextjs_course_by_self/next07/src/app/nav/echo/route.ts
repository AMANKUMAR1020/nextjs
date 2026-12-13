import { NextResponse } from "next/server";
export async function GET(request: Request){
    const { searchParams } = new URL(request.url)
    const obj = Object.fromEntries(searchParams.entries())
    return NextResponse.json(obj);
}





// import { NextResponse } from "next/server";
// export async function GET(request: Request){
//     const { searchParams } = new URL(request.url)
//     const name = searchParams.get('name')
//     const tech = searchParams.get('tech')

//     return NextResponse.json({name,tech});
// }









// import { NextResponse } from "next/server"
// export async function GET(request: Request){
//     const { searchParams } = new URL(request.url)
//     const obj = Object.fromEntries(searchParams.entries())    
//     return NextResponse.json(obj)
// }


// import { NextResponse } from "next/server"
// export async function GET(request: Request){
//     const { searchParams } = new URL(request.url)
//     const name = searchParams.get('name')
//     const instrument = searchParams.get('instrument')

//     return NextResponse.json({ name, instrument})
// }