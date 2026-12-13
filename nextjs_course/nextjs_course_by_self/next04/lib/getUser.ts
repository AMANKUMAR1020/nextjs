export default async function getUser(userId: string) {
    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)

    if (!res.ok) return undefined

    return res.json()
}

// L-3
// export default async function getUser(userId: string) {
//     const res = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)

//     if (!res.ok) throw new Error('failed to fetch user')

//     return res.json()
// }