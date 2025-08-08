import { useGetRequest } from "../lib/utils";

interface Stats {
    all: number;
    user_rank: Rank
    user_rankings: Rank[];
}

interface Rank {
    first_name: string;
    placement: number;
    balance: number;
}



function RankingPage() {
    const { data, isLoading } = useGetRequest("/user/friends", ["friends"])
    const stats: Stats | undefined = data

    return (
        <div className="h-full text-black w-screen bg-white p-4 pb-24 overflow-auto no-scrollbar">
            <h1 className="text-center text-2xl font-bold">Rankings</h1>
            {isLoading && <div className="text-center">Loading...</div>}
            {stats &&
                <>
                    <div className="flex justify-between items-center h-20 my-2 bg-gray-50 p-2 rounded-lg">
                        <div className="flex justify-center items-center gap-4">
                            <div className="aspect-square h-12 rounded-full bg-black"></div>
                            <div className="flex justify-center items-start flex-col">
                                <p className="w-fit text-lg">{stats?.user_rank.first_name}</p>
                                <span className="uppercase text-gray-500">{stats?.user_rank.balance}$ AXO</span>
                            </div>
                        </div>
                        <span className="text-lg">#{stats?.user_rank.placement}</span>
                    </div>
                    <div className="flex justify-between items-center text-lg">
                        <h2 className="font-semibold">{stats?.all} holders</h2>
                        <p>(Top 50)</p>
                    </div>
                    <div className="flex flex-col justify-start items-center p-2">
                        {isLoading && "Loading..."}
                        {stats &&
                            stats.user_rankings.map((user) => <HolderCard user={user} key={user.placement} />)
                        }
                    </div>
                </>
            }
        </div>
    )
}


function HolderCard({ user }: { user: Rank }) {
    return (
        <div className="flex w-full justify-between items-center h-20 my-2 bg-gray-50 p-2 rounded-lg">
            <div className="flex justify-center items-center gap-4">
                <div className="aspect-square h-12 rounded-full" style={{ backgroundColor: getRandomHexColor() }}></div>
                <div className="flex justify-center items-start flex-col">
                    <p className="w-fit text-lg">{user.first_name}</p>
                    <span className="uppercase text-gray-500">{user.balance}$ AXO</span>
                </div>
            </div>
            <span className="text-lg">#{user.placement}</span>
        </div>
    )

}

function getRandomHexColor(): string {
    const randomColor = Math.floor(Math.random() * 16777215);
    return `#${randomColor.toString(16).padStart(6, '0')}`;
}


export default RankingPage