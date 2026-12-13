import { Recursive } from "next/font/google"
//'https://api.github.com/repos/{owner}/{repo}/git/trees/{tree_sha}?recursive=1'

type Filetree = {
    "tree":[
        {
            "path":string,
        }
    ]
}

export async function getPostByName(fileName:string):
Promise<BlogPost | undefined>{

    const res = await fetch (`https://raw.githubusercontent.com/AMANKUMAR1020/mdx-file/main/${fileName}`,{
        headers :{
            Accept: 'application/vnd.github+json',
            Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
            'X-Github-Api-Version': '2022-11-28',
        }
    })

}

export async function getPostsMeta(): Promise<Meta[] | undefined> {
    const res = await fetch('https://api.github.com/repos/AMANKUMAR1020/mdx-file/git/trees/main?recursive=1', {
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
        'X-Github-Api-Version': '2022-11-28'
      }
    });

    if( !res.ok) return undefined
    const repoFiletree: Filetree = await res.json()

    const filesArray = repoFiletree.tree.map(obj =>obj.path).filter(path =>path.endsWith('.mdx'))

    const posts : Meta[]= []
    for(const file of filesArray){
        const post = await gotPostByName(file)
        if(post){
            const { meta } = post
            posts.push(meta)
        }
    }
    return posts.sort((a,b) => a.date < b.date ? 1 : -1)
}
  



// import { getSortedPostsData } from "@/lib/posts"
// import ListItem from "./Listitem"

// export default function Posts() {
//     const posts = getSortedPostsData()

//     return (
//         <section className="mt-6 mx-auto max-w-2xl">
//             <h2 className="text-4xl font-bold dark:text-white/90">Blog</h2>
//             <ul className="w-full">
//                 {posts.map(post => (
//                     <ListItem key={post.id} post={post} />
//                 ))}
//             </ul>
//         </section>
//     )
// }