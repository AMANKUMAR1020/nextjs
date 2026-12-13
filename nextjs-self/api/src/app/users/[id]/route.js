//37
// import { NextResponse } from "next/server";
// import { user } from "@/util/db";

// export function GET(requset,content){
    
//     //console.log(content.params.id)
//     const userData = user.filter((item) => item.id == content.params.id)

//     return NextResponse.json(
//         userData.length == 0 ? 
//         {result: "No data found",success:false} :
//         userData,{status:200})
// }






import { NextResponse } from "next/server";
import { user } from "@/util/db";

export function GET(requset,content){
    
    //console.log(content.params.id)
    const userData = user.filter((item) => item.id == content.params.id)

    return NextResponse.json(
        userData.length == 0 ? 
        {result: "No data found",success:false} :
        userData[0],{status:200})
}


export async function PUT(request, content) {
    
    let payload = await request.json();
    payload.id = content.params.id
    console.log(payload)
    console.log(payload.id)

    return NextResponse.json({result:"text update ",success:true},{status:200})
}


export function DELETE(request,content){
    let id = content.params.id
    if(id){
        return NextResponse.json({result:"User deleted", success:true},{status:200})
    }else{
        return NextResponse.json({result:"internal error, please rtry after sometime", success:true},{status:200})
    }
}