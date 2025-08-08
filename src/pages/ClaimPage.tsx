import { useMutation } from "@tanstack/react-query"
import blub from "../assets/blub.png"
import { Icons } from "../components/icons"
import { apiClient } from "../lib/axios"
import queryClient from "../lib/react-query"
import { toast } from "sonner"
import { useState, useEffect, useContext } from "react"
import { UserContext } from "../context/UserContext"
import Header from "../components/Header"

function formatNumber(num: number) {
    return String(num).padStart(2, '0');
}

function ClaimPage() {
    const { isPending, mutate } = useMutation({
        mutationFn: () => {
            return apiClient.get("/user/profit/claim")
        },
        onSuccess: (data) => {
            // @ts-ignore
            queryClient.invalidateQueries(["user"])
            localStorage.setItem("lastClaim", String(Date.now() + 1800000))
            toast.success(`You’ve just snagged ${data.data} AXO! 🎉, come back in 30 minutes to grab some more.`)
        },
        onError: (error: any) => {
            const timeLeft = calculateTimeLeft(Date.now() + error.response.data)
            toast.error(`You're just ${formatNumber(timeLeft.minutes)} minutes and ${timeLeft.seconds} seconds away from your next claim! Hang in there!`)
        }
    })

    const targetTime = Number(localStorage.getItem("lastClaim"))

    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft(targetTime));

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(calculateTimeLeft(targetTime));
        }, 1000);

        // Cleanup on component unmount
        return () => clearInterval(timer);
    }, [targetTime]);

    function calculateTimeLeft(target: number) {
        const now = Date.now();
        const difference = target - now;

        if (difference <= 0) {
            return { days: 0, hours: 0, minutes: 0, seconds: 0 };
        }

        const seconds = Math.floor((difference / 1000) % 60);
        const minutes = Math.floor((difference / 1000 / 60) % 60);
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));

        return { days, hours, minutes, seconds };
    }

    const handleX = () => {
        window.open("https://x.com")
    }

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
        <div className="flex flex-col justify-between h-full">
            <Header />
            <div className="bg-white gap-2 text-black flex-grow rounded-t-3xl pt-6 px-6 flex flex-col justify-between overflow-hidden no-scrollbar pb-24">
                <div className="flex justify-center items-center gap-1 flex-col">
                    <h1 className="text-2xl font-bold">Claim $AXO</h1>
                    <p className="text-xs text-center">
                        Click on Claim AXO tokens Every 30 minutes and Receive
                        Up to 5$ worth of AXO with each claim (number you receive is randomized)
                    </p>
                </div>
                <img
                    src={blub}
                    alt="blub"
                    className="object-contain max-h-full w-auto"
                    style={{ maxHeight: '30%', flexShrink: 1 }} // Allow vertical shrinking
                />
                <div className="w-full px-10">
                    <button
                        disabled={isPending || !(timeLeft.days === 0 && timeLeft.hours === 0 && timeLeft.minutes === 0 && timeLeft.seconds === 0)}
                        onClick={() => mutate()}
                        className="bg-gradient-to-r from-blue-400 to-pink-500 text-white font-semibold py-2 px-6 rounded-lg shadow-lg text-xl h-14 w-full uppercase"
                    >
                        {timeLeft.days === 0 && timeLeft.hours === 0 && timeLeft.minutes === 0 && timeLeft.seconds === 0 ? (isPending ? "Loading..." : "CLAIM") : `${formatNumber(timeLeft.minutes)}:${formatNumber(timeLeft.seconds)}`}
                    </button>
                </div>
                <div className="bg-gradient-to-r from-blue-500 to-blue-300 text-white px-5 py-2 rounded-lg">
                    <div className="text-xl">Let others claim for You!</div>
                    <div className="text-xs">
                        Invite your friends, and each time any of your friends claim AXO
                        you will receive 20% of their claim instantly!
                    </div>
                    <div className="flex justify-between items-center mt-4">
                        <button onClick={handleInviteClick} className="bg-white text-black capitalize p-1 px-4 rounded-lg">invite</button>
                        <Icons.friends />
                    </div>
                </div>
            </div>
        </div>

    )
}

export default ClaimPage