import Header from "./Header"

export default function DashBoardLayout({
    children,
    team,
    analytics,
}: Readonly<{
    children: React.ReactNode
    team: React.ReactNode
    analytics: React.ReactNode
}>){
    return (
        <div className=" bg-slate-300 w-screen p-2 m-2 text-center">
            <Header/>
            {children}
            <div className="flex w-auto h-auto bg-blue-900">
                {team}
                {analytics}
            </div>
        </div>
    )
}