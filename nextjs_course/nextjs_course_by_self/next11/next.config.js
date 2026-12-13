/** @type {import('next').NextConfig} */
const nextConfig = {
images:{
    remotePatterns:[
        {
        protocol:'https',
        hostname:'raw.githubusercontent.com',
        port:'',
        pathname:'/AMANKUMAR1020/test-blogposts/main/images/**',
    },
  ],
},

}
module.exports = nextConfig
