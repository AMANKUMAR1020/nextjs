/** @type {import('next').NextConfig} */
const nextConfig = {
    output:"export",//on give write on terminal "npm run build" it create jsx into static html file
    redirects:async()=>{
        return[
            {
                source:'/users',
                destination:'/',
                permanent:false
            },
            // {
            //     source:'/components',
            //     destination:'/',
            //     permanent:false
            // }, //it give warning ,but work
            {
                source:'/seller',
                destination:'/',
                permanent:false
            },
            {
                source:'/users/:userId',
                destination:'/',
                permanent:false
            }
        ]
    }
}

module.exports = nextConfig
