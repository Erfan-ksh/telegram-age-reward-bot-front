import { apiClient } from "../lib/axios"

export const claimLevelUp = async () => {
    const res = await apiClient.get("/user/level/claim")
    return res
}