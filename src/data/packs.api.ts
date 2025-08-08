import { apiClient } from "../lib/axios"

export const claimPack = async (itemID: number, paymentMethod: string) => {
    const res = await apiClient.get("/user/packs/claim?pack-id=" + itemID + "&payment-method=" + paymentMethod)
    return res.data
}