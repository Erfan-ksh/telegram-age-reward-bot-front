import { createContext, useEffect, useState } from "react";
import { useGetRequest } from "../lib/utils";
import { useNavigate } from "react-router-dom";
import loading from "../assets/giphy.webp"
import blub from "../assets/blub.png"


export const UserContext = createContext<UserAccount | undefined>(undefined)

interface SignUpRewards {
    age: number;
    age_reward: number;
    premium_reward: number;
}

interface UserAccount {
    user_id: number;
    first_name: string;
    balance: number;
    profit_from_invites: number;
    profit_from_rewards: number;
    profit_from_tasks: number;
    is_sign_up: boolean;
    sign_up_rewards?: SignUpRewards;
}

export function UserProvider({ children }: { children: any }) {
    const [showApp, setShowApp] = useState(false)
    const { data, isLoading, isError, error } = useGetRequest('/user/data', ["user"])
    const user: UserAccount | undefined = data

    console.log(JSON.stringify(user))

    const navigate = useNavigate()
    useEffect(() => {
        if (user?.is_sign_up) {
            navigate("/signup")
            return
        }
    }, [user])

    useEffect(() => {
        const timer = setTimeout(() => {
            setShowApp(true);
        }, 4000);

        return () => clearTimeout(timer);

    }, [])

    if (isLoading || !showApp) {
        return (
            <div className="h-screen flex justify-between items-center flex-col gap-4 text-xl font-bold bg-[#0a6ab9]">
                <img src={loading} alt="loading" className="w-full h-[60%]" />
                <div className="text-3xl text-[#D374FF] uppercase">Loading...</div>
                <div className="flex justify-center items-center gap-2">
                    <img src={blub} alt="blub" className="size-10" />
                    <div className="text-black text-base">AXO Community</div>
                </div>
            </div>
        )
    }

    if (isError) {
        return (
            <div className="h-screen flex justify-center items-center flex-col gap-4">
                <div className="font-bold text-xl mx-auto text-center">{error?.message}</div>
                <button onClick={(e) => {
                    e.preventDefault()
                    window.location.reload();
                }} className="bg-[#FFFFFF33] p-2 rounded-lg border-2 border-transparent hover:border-white font-bold">Reload Page</button>
            </div>)
    }

    return (
        <UserContext.Provider value={user}>
            {children}
        </UserContext.Provider>
    )

}