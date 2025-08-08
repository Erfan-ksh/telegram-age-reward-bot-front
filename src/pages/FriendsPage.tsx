import { useContext } from "react"
import blub from "../assets/blub.png"
import { UserContext } from "../context/UserContext"

function FriendsPage() {
    const user = useContext(UserContext)

    const handleInviteClick = () => {
        const text = `My Friends Link👆

Join new mini app called AXO coin 💕

Join with my Link and Get rewarded Instantly Based on your Account Age & Premium status 🎁

Here you can earn 0.5$ AXO every 30 minutes 💎

And on top of that you can earn 20% of your referral earnings.`
        // @ts-ignore
        window.open(`https://t.me/share/url?url=${"https://t.me/<BOT_USERNAME>/<MINIAPP_NAME>?startapp=" + user?.user_id}&text=${text}`, "_blank")
    }


    return (
        <div className="h-full w-screen bg-white p-4 flex justify-around items-center flex-col pb-24 overflow-auto">
            <div className="w-full">
                <img src={blub} alt="blub" className="size-full" />
            </div>
            <div className="flex justify-center items-center flex-col gap-2">
                <div className="text-xs font-semibold text-black flex flex-col justify-center items-center">
                    <span className="text-base">
                        Each Friend: +1$ AXO
                    </span>
                    <p className="text-center text-sm mb-4">
                        Additionally you Receive 20% of each claim that your referrals do

                        (Meaning if your referral receive 0.5$ after claiming
                        You get 0.1$ in you account instantly!)
                    </p>
                    <span>
                        Your Friends : {user?.profit_from_invites && Math.floor(user.profit_from_invites)}
                    </span>
                </div>
                <button onClick={handleInviteClick} className="bg-gradient-to-r from-blue-400 to-pink-500 text-white font-semibold py-2 px-6 rounded-lg shadow-lg text-xl h-14">
                    Invite your friends
                </button>
            </div>
        </div>
    )
}

export default FriendsPage