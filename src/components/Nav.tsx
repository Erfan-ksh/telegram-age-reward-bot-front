import { Icons } from "./icons"
import { Link } from "react-router-dom"
import { useLocation } from "react-router-dom"
import { cn } from "../lib/utils"

function Nav() {

    return (
        <div className="absolute flex p-2 justify-center items-center bottom-0 left-1/2 transform -translate-x-1/2 z-20 w-full bg-white">
            <div className="flex justify-between px-4 items-center gap-1 py-1 bg-[#FFFFFF33] w-full">
                <NavItem to="/" title={"home"} Icon={Icons.home} />
                <NavItem to="/friends" title={"friends"} Icon={Icons.friends} />
                <NavItem to="/claim" title={"claim"} Icon={Icons.claim} />
                <NavItem to="/ranking" title={"ranking"} Icon={Icons.rankings} />
                <NavItem to="/airdrop" title={"airdrop"} Icon={Icons.dropship} />
            </div>
        </div>
    )
}

function NavItem({ title, Icon, to }: { title: string, Icon: any, to: string }) {
    const location = useLocation()

    return (
        <Link to={to} className={cn("capitalize flex items-center justify-center flex-col gap-[2px] border-b-2 border-transparent", to === location.pathname && "border-black")}>
            <div className="size-8">
                <Icon />
            </div>
            <h2 className="text-black capitalize">{title}</h2>
        </Link>
    )
}

export default Nav