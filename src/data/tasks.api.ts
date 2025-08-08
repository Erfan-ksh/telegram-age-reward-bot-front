import { apiClient } from "../lib/axios"

export const claimTask = async (taskID: number) => {
    const res = await apiClient.get("/user/tasks/claim?task-id=" + taskID)
    return res.data
}