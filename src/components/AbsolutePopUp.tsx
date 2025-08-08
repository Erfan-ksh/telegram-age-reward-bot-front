import { cn } from "../lib/utils"

export default function AbsolutePopUp(props: any) {
    return (
        <div className={cn("absolute size-full top-0 left-0 flex flex-col", !props.showPopUp && "hidden")}>
            <div className="bg-[#00000070] grow" onClick={() => {
                props.setShowPopUp(!props.showPopUp)
            }}></div>
            <div className={cn("w-full h-64 bg-[#FFFFFFE5]  p-11 z-20 flex justify-center items-center gap-4 flex-col", props.className)}>
                {props.children}
            </div>
        </div>
    )
}