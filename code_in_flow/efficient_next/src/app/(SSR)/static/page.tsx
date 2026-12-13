import { Img } from "@/models/image";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "static image gallary",
};

export default async function Page() {
//    const response = await fetch('https://api.unsplash.com/photos/random?client_ids'+ process.env.ACCESS_KEY);    
    const response = await fetch('https://api.unsplash.com/photos/random?client_id='+ process.env.ACCESS_KEY);    

    const image:Img = await response.json();
 //   console.log(image)

    const width = Math.min(200, image.width);
    const height = (width / image.width) * image.height;

    return (<>
    <p>This page<strong> fetches and caches data at build time</strong>. Even though the Unsplash API always returns a new image, we see the same image after refreshing the page until we compile the project again.</p>
        <Image
            src={image.urls.raw}
            width={image.width}
            height={image.height}
            alt={image.description}
        />

        By <Link href={'/user/'+image.user.username}>{image.user.username}</Link>
    </>)
}