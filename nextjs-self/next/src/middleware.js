import { NextResponse } from "next/server";

export function middleware(request){
    
    //console.log('Dewali..')
    
    //redering too many times//return NextResponse.redirect(new URL("/login",request.url))

    if(request.nextUrl.pathname !== '/login'){//changing route page
        return NextResponse.redirect(new URL("/login",request.url))
    }
}

export const config ={//if given path will call it render to login page
    matcher:["/about/:path*","/study/:path*","/dynamic-route/page"]
}