import { Img } from "@/models/image";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "dynamic image gallary",
};

export const revalidate = 15;//re-load the server again, you can eithor use this or no-cache/no-store

export default async function Page() {
    const response = await fetch('https://api.unsplash.com/photos/random?client_id='+ process.env.ACCESS_KEY,{
//        cache:"no-cache",//cache:"no-store" // this is also not store cache and reload new image
  //      next:{revalidate : 0}
    });

    const image:Img = await response.json();

    const width = Math.min(580, image.width);
    const height = (width / image.width) * image.height;

    return (<>
    <p>This page uses<strong> incremental static regeneration.</strong> A new image is fetched every 15 seconds (after refreshing the page) and then served from the cache for that duration.</p>

        <Image
            src={image.urls.raw}
            width={image.width}
            height={image.height}
            alt={image.description}
        />

        By <Link href={'/user/'+image.user.username}>{image.user.username}</Link>
    </>)
}