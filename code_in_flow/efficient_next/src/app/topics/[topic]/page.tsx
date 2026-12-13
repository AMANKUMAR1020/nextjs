import { Img } from "@/models/image"
import Image from "next/image";
import type { Metadata } from "next";



export const metadata: Metadata = {
    title: "topic, image gallary",
  };


interface PageProps{
    params:{ topic: string},
    //searchParams: { [key: string]: string | string[] | undefined },
}

export async function generateStaticParams(){
    return ["holiday","coding","travel"].map((topic)=>({topic}))
}

export default async function Page({params: {topic}}: PageProps) {
    const response = await fetch(`https://api.unsplash.com/photos/random?query=${topic}&count=5&client_id=${process.env.ACCESS_KEY}`)
    const images: Img[] = await response.json();

    return(<div>
        <h1>{topic}</h1>
        {
            images.map(image => (
                <div key={image.urls.raw}>
                    <p>{image.description}</p>
                </div>
                // <Image
                //     src={image.urls.raw}
                //     width={250}
                //     height={250}
                //     alt={image.description}
                //     key={image.urls.raw}
                // />
            ))
        }
    </div>)    
}