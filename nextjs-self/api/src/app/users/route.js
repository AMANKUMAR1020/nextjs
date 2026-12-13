//36
// import { NextResponse } from "next/server";

// export function GET(requset){
//     return NextResponse.json({name:"aman",age:90,class:12},{status:200})
// }

//38
// import { NextResponse } from "next/server";
// import { user } from "@/util/db";

// export function GET(){
//     const data = user
//     return NextResponse.json(data,{status:200})
// }







import { NextResponse } from "next/server";
import { user } from "@/util/db";

export function GET(){
    const data = user
    return NextResponse.json(data,{status:200})
}

export async function POST(request) {
    try {
      let payload = await request.json();
      console.log(payload);
      console.log(payload.name);
      return NextResponse.json({ result: "hello" ,success:true});
    } catch (error) {
      console.error(error);
      return NextResponse.status(500).json({ error: "Internal Server Error",success:false });
    }
}


export async function PUT(request, content) {
    
  let payload = await request.json();
  payload.id = content.params.id
  console.log(payload)
  console.log(payload.id)

  return NextResponse.json({result:"text update ",success:true},{status:200})
}