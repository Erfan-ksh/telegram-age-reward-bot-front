import blub from "../assets/blub.png"
import { Icons } from "../components/icons"
import { useContext } from "react"
import { UserContext } from "../context/UserContext"
import { useGetRequest } from "../lib/utils"
import { useMutation } from "@tanstack/react-query"
import { apiClient } from "../lib/axios"
import { cn } from "../lib/utils"
import { useState } from "react"
import { toast } from "sonner"
import queryClient from "../lib/react-query"
import { useNavigate } from "react-router-dom"
import Header from "../components/Header"
import { config } from "../config"

interface Task {
    task_id: number;
    title: string;
    description: string;
    task_type: string;
    reward: number;
    link: string;
    channel_username: string;
    channel_id: number;
    status: string;
    is_partner_task: boolean;
}


function HomePage() {
    const user = useContext(UserContext)
    const { data, isLoading, isError, error } = useGetRequest("/user/tasks", ["tasks"])
    const tasks: Task[] | undefined = data

    const partnerTasks = tasks?.filter((task) => {
        return task.is_partner_task
    })
    const otherTasks = tasks?.filter((task) => {
        return !task.is_partner_task
    })

    const [showAllTasks, setShowAllTasks] = useState(false)

    return (
        <div className="flex flex-col h-full overflow-auto no-scrollbar">
            <Header />
            <div className="bg-white grow rounded-t-3xl pb-24">
                <div className="flex justify-around items-center h-56">
                    <div className="size-48">
                        <img src={blub} alt="blub" className="size-full" />
                    </div>
                    <div className="flex flex-col justify-around items-center text-black h-full py-6">
                        <span className="font-normal text-3xl w-fit">{user?.balance}$ AXO</span>
                        <div>
                            <div className="flex justify-between items-center gap-2 w-full">
                                <div className="flex flex-col text-start">
                                    <span className="text-[#D9A7FF] text-xl">Claim</span>
                                    <span className="text-sm">+{user?.profit_from_rewards}$ AXO</span>
                                </div>
                                <div className="size-9">
                                    <img src={blub} alt="blub" className="size-full" />
                                </div>
                            </div>
                            <div className="flex justify-between items-center gap-2 w-full">
                                <div className="flex flex-col text-start">
                                    <span className="text-[#D9A7FF] text-xl">Tasks</span>
                                    <span className="text-sm">+{user?.profit_from_tasks}$ AXO</span>
                                </div>
                                <div className="size-9">
                                    <img src={blub} alt="blub" className="size-full" />
                                </div>
                            </div>
                            <div className="flex justify-between items-center gap-2 w-full">
                                <div className="flex flex-col text-start">
                                    <span className="text-[#D9A7FF] text-xl">Invites</span>
                                    <span className="text-sm">+{user?.profit_from_invites}$ AXO</span>
                                </div>
                                <div className="size-9">
                                    <img src={blub} alt="blub" className="size-full" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {isLoading &&
                    <div className="text-xl font-bold text-center text-black">
                        Loading...
                    </div>
                }
                {isError && <div>{error.message}</div>}
                {data &&
                    <>
                        {/* tasks */}
                        <div className="px-10 text-base font-semibold text-black mb-2">
                            <span className="text-[#D9A7FF] ">Tasks:</span>
                            <div className="w-full flex flex-col justify-center items-center gap-2">
                                {/* task list */}
                                {
                                    showAllTasks && (otherTasks && otherTasks?.length < 1 ? "no tasks availabe" :
                                        otherTasks?.filter((task) => {
                                            return !task.title.includes("Follow our X page")
                                        }).map((task) => <TaskCard task={task} key={task.task_id} />))
                                }
                                {
                                    !showAllTasks && (otherTasks && otherTasks?.length < 1 ? "no tasks availabe" :
                                        otherTasks?.slice(0, 3).map((task) => <TaskCard task={task} key={task.task_id} />))
                                }
                            </div>
                            {otherTasks &&
                                otherTasks?.length > 5 &&
                                <div onClick={() => setShowAllTasks(!showAllTasks)} className="flex justify-center items-center gap-2">
                                    <Icons.arrow className={cn(showAllTasks && "rotate-180")} />
                                    <button className="text-sm text-center my-2">{!showAllTasks ? "Show All Tasks" : "Show less"}</button>
                                </div>
                            }
                        </div>
                        {/* Partner Tasks: */}
                        <div className="px-10 text-base font-semibold text-black">
                            <span className="text-[#D9A7FF]">Partner Tasks:</span>
                            <div className="flex flex-col justify-center items-center gap-2 px-4 mt-4">
                                {/* task list */}
                                {partnerTasks && partnerTasks?.length < 1 ? "no tasks availabe" :
                                    partnerTasks?.map((task) => <TaskCard task={task} key={task.task_id} />)
                                }
                            </div>
                            {/* {partnerTasks &&
                                partnerTasks?.length > 1 &&
                                <div className="flex justify-center items-center gap-2">
                                    <Icons.arrow />
                                    <button className="text-sm text-center my-2">Show All Tasks</button>
                                </div>
                            } */}
                        </div>
                    </>
                }
            </div>
        </div >
    )
}

function TaskCard({ task }: { task: Task }) {
    const { isPending, mutate } = useMutation({
        mutationFn: () => {
            return apiClient.get("/user/tasks/claim?task-id=" + task.task_id)
        },
        onSuccess: async (data) => {
            if (task.task_type === "claim") {
                toast.success("You will be rewarded after our review.")
                return
            }
            // @ts-ignore
            await queryClient.invalidateQueries(["user"])
            // @ts-ignore
            await queryClient.invalidateQueries(["tasks"])
            console.log(data)
            toast.success(data.data)
        },
        onError: (error: any) => {
            console.log(error)
            toast.error(error.response.data)
        }

    })

    const user = useContext(UserContext)

    const [isCheckActive, setIsCheckActive] = useState(false)

    const handleAddToStory = () => {
        // @ts-ignore
        window.Telegram.WebApp.shareToStory(config.FRONTEND_URL + "/story1.jpg", {text: `Check out AXO Airdrop, Here you can earn 0.5$ AXO every 30 minutes! 💕🚀
Click on the link to open Airdrop`, widget_link: {url: "https://http://t.me/<BOT_USERNAME>/<MINIAPP_NAME>?startapp" + user?.user_id, name:"axocoin"}})
    }

    const handleLinkOpen = () => {
        setIsCheckActive(true)
        if (task.title.includes("story")) {
            handleAddToStory()
        } else {
            window.open(task.link, "_blank")
        }

    }

    const handleCheck =  () => {
        if (!isCheckActive) {
            toast.info("You should do the task first.")
            return
        }
        mutate()
    }

    return (
        <div className={cn("flex justify-between items-center w-full rounded-lg border-2 border-black px-3 py-1", task.status === "claimed" && "opacity-60")}>
            <div className="flex flex-col justify-center items-start">
                <span>{task.title}</span>
                <div className="inline-flex justify-center items-center gap-2">
                    <span className={cn("text-xs ml-2 border-black pr-2", ((task.task_type === "join" || task.title.includes("story")) || task.task_type === "claim") && "border-r-[1px]")}>+{task.reward} AXO</span>
                    {((task.task_type === "join" || task.title.includes("story")) || task.task_type === "claim") &&
                        <button disabled={isPending} onClick={handleCheck} className="bg-white border-[1px] border-black rounded-[10px] px-1 text-[10px]">check</button>
                    }
                </div>
            </div>
            <div>
                <button onClick={handleLinkOpen} className="h-8 bg-black text-white px-5 py-1 rounded-lg font-normal text-base">{task.task_type === "join" ? "Join" : "Open"}</button>
            </div>
        </div>
    )

}

export default HomePage