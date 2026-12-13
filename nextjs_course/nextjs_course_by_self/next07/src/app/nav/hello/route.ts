// import { NextResponse  } from "next/server"

// export async function GET() {
//    // return NextResponse.json({"message": 'Ho'})//in json
//     return new NextResponse(`I'm ho not ho`) // simple text
// }

import { NextResponse } from "next/server";

export async function GET(){
    return NextResponse.json({"message":"hey there"});
}