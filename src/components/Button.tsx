import { Icons } from "./icons"

function Button() {
    return (
        <div className="flex xxs:flex-col xxs:col-span-2 w-full">
            <div className="flex justify-center items-center gap-2 bg-[#FFFFFF33] p-2 rounded-md w-full">
                <Icons.friends className="size-7" />
                <p>Friends</p>
            </div>
        </div>
    )
}

export default Button