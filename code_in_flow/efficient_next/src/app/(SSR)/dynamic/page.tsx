import { Img } from "@/models/image";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "dynamic image gallary",
};

//export const revalidate = 0;//re-load the server again, you can eithor use this or no-cache/no-store

export default async function Page() {
    const response = await fetch('https://api.unsplash.com/photos/random?client_id='+ process.env.ACCESS_KEY,{
//        cache:"no-cache",//cache:"no-store" // this is also not store cache and reload new image
  //      next:{revalidate : 0}
    });

    const image:Img = await response.json();

    const width = Math.min(580, image.width);
    const height = (width / image.width) * image.height;

    return (<>
    <p>This page <strong>fetches data dynamically.</strong> Every time you refresh the page, you get a new image from the Unsplash API.</p>
        <Image
            src={image.urls.raw}
            width={image.width}
            height={image.height}
            alt={image.description}
        />

        By <Link href={'/user/'+image.user.username}>{image.user.username}</Link>
    </>)
}