import { toast } from "sonner"
import blub from "../assets/blub.png"
import { Icons } from "../components/icons"
import { useContext, useEffect, useState } from "react"
import { UserContext } from "../context/UserContext"


function WithdrawPage() {
    const user = useContext(UserContext)

    const [isAble, setIsAble] = useState(true)

    useEffect(() => {
        if (user?.balance && user?.balance < 150) {
            toast.error("To make a withdrawal, please ensure you have a minimum balance of 150$ AXO.", {duration: Infinity})
            setIsAble(false)
        }

    }, [user?.balance])

    const handleGuide = () => {
        toast.info(`you can request and withdraw 10% of your balance from AXO Airdrop 
this 10% of balance is only available on Solana rest of 90% is available in TON network which you can withdraw once Airdrop ends 

Note that this balance will become available to trade in early 2025
around the same date that airdrop ends
`, { duration: Infinity })
    }

    return (
        <div className="flex flex-col h-full">
            <div className="text-[#D9A7FF] flex flex-col justify-around bg-white gap-2 rounded-t-3xl pt-6 px-6 overflow-auto grow no-scrollbar pb-24">
                <img
                    src={blub}
                    alt="blub"
                    className="object-contain max-h-full w-auto"
                    style={{ maxHeight: '50%', flexShrink: 1 }} // Allow vertical shrinking
                />
                <div className="text-xl font-normal flex justify-center items-center gap-2">
                    Withdraw $AXO <button onClick={handleGuide}><Icons.help /></button>
                </div>
                <div>
                    Enter Your Solana (SOL) wallet address:<br />
                    you can use Phantom wallet or Trust wallet<br />
                    {isAble && <span className="underline">{`You’re eligible to make a withdrawal of ${user?.balance && Math.ceil(user?.balance * 0.2)}$ AXO.`}</span>}
                </div>
                <input type="text" placeholder="your Wallet address here..." className="bg-white p-2 outline-none border-[1px] border-black rounded-lg text-blue-600" />
                <button disabled={!isAble}
                    className="disabled:opacity-60  bg-gradient-to-r from-blue-400 to-pink-500 text-white font-semibold py-2 px-6 rounded-lg shadow-lg text-xl h-14 w-full uppercase"
                >
                    {
                        isAble ? "Withdraw" : "Not Allowed"
                    }
                </button>
            </div>
        </div>
    )
}

export default WithdrawPage