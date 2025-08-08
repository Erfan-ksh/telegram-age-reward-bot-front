import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../context/UserContext";
import cake from "../assets/cake.gif"
import happy from "../assets/confetti.gif"
import star from "../assets/star gif 48x48.gif"
import blub from "../assets/blub.png"


function SignUp() {
    const navigate = useNavigate()
    const handleSubmit = () => {
        navigate("/")
        return
    }

    const user = useContext(UserContext)

    return (
        <div className="h-full bg-white p-4 pb-24 text-black">
            <h1 className="text-3xl  capitalize text-center font-normal text-[#C13DFF]">Congratulations</h1>
            <p className="text-center font-semibold text-base">You won Free Tokens !</p>
            <div className="h-full flex flex-col justify-around items-center">
                <div className="h-44 grid grid-cols-[1fr_2fr_1fr] grid-rows-1 justify-center items-center">
                    <img src={happy} alt="happy" className="-rotate-[80deg]" />
                    <img src={blub} alt="blub" />
                    <img src={happy} alt="happy" />
                </div>
                <div className="flex flex-col justify-center items-center gap-4">
                    <div className="flex justify-center items-center">
                        <img src={cake} alt="cake" className="size-10" />
                        <p className="font-semibold text-base">Your Telegram Account Age Bonus ({user?.sign_up_rewards?.age} years): {user?.sign_up_rewards?.age_reward}$ AXO </p>
                    </div>
                    <div className="flex justify-center items-center">
                        <img src={star} alt="star" className="size-10" />
                        <p className="font-semibold text-base">Telegram Premium Bonus: {user?.sign_up_rewards?.premium_reward === 0 ? "Your account is not premium" : `${user?.sign_up_rewards?.premium_reward}$ AXO`} </p>
                    </div>
                    <button onClick={handleSubmit} className="flex justify-center items-center gap-2 bg-gradient-to-r from-blue-400 to-pink-500 text-white font-semibold py-2 px-6 rounded-lg shadow-lg text-xl h-14">
                        Continue To APP
                    </button>
                </div>
            </div>
        </div>
    )
}

export default SignUp