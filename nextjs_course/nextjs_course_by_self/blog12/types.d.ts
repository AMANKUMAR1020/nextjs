import { JSXElementConstructor, ReactElement } from "react"

type Meta = {
    id: string,
    title: string,
    date: string,
    tags: string[]
}

type BlogMeta = {
   meta: Meta,
   content: ReactElement<any, string | JSXElementConstructor<any>>, 
}