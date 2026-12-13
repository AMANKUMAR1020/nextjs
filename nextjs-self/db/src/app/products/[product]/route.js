import { connectionSrt } from "@/lib/db";
import { NextResponse } from "next/server";
import mongoose from "mongoose"
import { Account } from "@/lib/model/account";


export async function PUT(request,content) {
    try {
        const productId = content.params.product
        const filter = {_id:productId}
        const payload = await request.json();
        console.log(payload)
        await mongoose.connect(connectionSrt)
        const result = await Account.findOneAndUpdate(filter,payload)
        return NextResponse.json({result,success:true})
    }
    catch (error) {
        return NextResponse.json({ error: error.message, success: false });
    }
}



export async function DELETE(request,content) {
    try {
        const productId = content.params.product
        const record = {_id:productId}
        await mongoose.connect(connectionSrt);
        const result = await Account.deleteOne(record)
        return NextResponse.json({result,success:true})
    }
    catch (error) {
        return NextResponse.json({ error: error.message, success: false });
    }
}