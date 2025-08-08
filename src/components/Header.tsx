import { useNavigate } from "react-router-dom"


function Header() {
    const navigate = useNavigate()
    const handler = () => {
        navigate("/withdraw")
        return
    }

    return (
        <div className="h-8 flex justify-center items-center gap-6 my-7 px-2">
            <p className="text-sm font-semibold text-center">You can withdraw your $AXO now !</p>
            <div className="flex justify-center items-center">
                <button onClick={handler} className="bg-white px-3 py-2 text-sm font-normal rounded-lg text-black h-8 min-w-[100px]">Withdraw Axo</button>
            </div>
        </div>
    )

}

export default Header