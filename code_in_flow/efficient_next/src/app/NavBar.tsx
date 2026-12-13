'use client'

// import { useRouter } from "next/router";
import { usePathname } from "next/navigation";

export default function NavBar(){

    // const route = useRouter();
    const pathname = usePathname();

//    console.log(pathname, route)
    console.log(pathname)

   return(<>
        <a href="/">Home</a><br/>
        <a href="/hello">hello</a><br/>
        <a href="/static">Static</a><br/>
        <a href="/dynamic">Dynamic</a><br/>
        <a href="/isr">ISR</a><br/>
        <a href="/random">random</a><br/>
   </>)
}