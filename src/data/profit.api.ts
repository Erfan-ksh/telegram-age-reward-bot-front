import { apiClient } from "../lib/axios"

export const claimProfitCard = async (itemID: number) => {
    const res = await apiClient.get("/user/shop/claim?shop-item-id=" + itemID)
    return res.data
}