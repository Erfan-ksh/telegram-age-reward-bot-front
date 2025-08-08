import { apiClient } from "../lib/axios"

export const activateTurbo = async () => {
    const res = await apiClient.get("/user/use-turbo")
    return res.data
}

export const activateFullEnergy = async () => {
    const res = await apiClient.get("/user/use-full-energy")
    return res.data
}

export const energyLevelUp = async () => {
    const res = await apiClient.get("/user/levelup")
    return res.data
}

export const multiTapLevelUp = async () => {
    const res = await apiClient.get("/user/multi-tap-levelup")
    return res.data
}