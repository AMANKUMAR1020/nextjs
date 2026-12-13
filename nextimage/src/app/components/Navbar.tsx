"use client"
import Image from "next/image";
import phone from '../../../public/phone.png'
import { useEffect, useState } from "react";
import Link from "next/link";
import Head from "next/head";

export default function Navbar(){
    const [rotate, setRotate] = useState<number>(0)
    
    useEffect(()=>{
       const RotatePhone =  setInterval(()=>{
            setRotate((rotate) => rotate >= 360 ? 0 : rotate + 2)
        },300)
        return () => clearInterval(RotatePhone)
    },[rotate])

    return(
        <div className="h-full w-full bg-gradient-to-l from-cyan-300 to-green-400 flex justify-center items-center">
            <Head>
                <div className="p-2 h-auto w-auto">
                    <Image
                        className="bg-transparent "
                        style={{ transform: `rotate(${rotate}deg)` }}
                        src={phone}
                        alt="Phone Icon"
                        placeholder="blur"
                        width={70}
                        height={70}
                    />
                </div>

            <Link href={"/"}>
                    <div className="p-2 m-2 text-3xl h-auto w-auto bg-gradient-to-r from-pink-500 to-yellow-400 font-semibold inline-block text-transparent bg-clip-text hover:cursor-pointer">
                        Image Gallery Starter
                    </div>
            </Link> 

                <Link href="www.versel.com" target="blank">
                    <button className="hidden text-sm font-sans text-purple-500">
                        visit to site <p className="animate:slide-right-normal 0.5s cubic-bezier(0.250, 0.460, 0.450, 0.940) 0s 1 normal both ">{"->"}</p>
                    </button>
                </Link>
            </Head>
        </div>
    )
}