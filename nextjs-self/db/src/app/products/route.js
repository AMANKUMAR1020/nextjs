import { connectionSrt } from "@/lib/db";
import { NextResponse } from "next/server";
import mongoose from "mongoose"
import { Account } from "@/lib/model/account";

export async function GET(){

    await mongoose.connect(connectionSrt) 
    const data = await Account.find();
    //console.log(data)
    return NextResponse.json({result:data,success:true})
}

export async function POST(request) {
    const payload = await request.json();

    try {
        await mongoose.connect(connectionSrt);
        let account = new Account(payload);
        const data = await account.save();
        return NextResponse.json({ result: data, success: true });
    } catch (error) {
        return NextResponse.json({ error: error.message, success: false });
    }
}