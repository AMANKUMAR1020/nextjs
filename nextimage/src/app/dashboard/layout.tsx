
export default function DashboardLayout({
    children
}:{
    children: React.ReactNode
}){
    return(<div className="p-1 m-1 h-full w-full bg-gradient-to-l from-cyan-300 to-green-400">
        {children}
    </div>)
}