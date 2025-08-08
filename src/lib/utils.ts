import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useQuery } from "@tanstack/react-query";
import { UseQueryResult } from "@tanstack/react-query";
import { type AxiosError } from "axios";
import { apiClient } from "../lib/axios";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatNumber(num: number) {
  const format = (value: number) =>
    value % 1 === 0 ? value.toString() : value.toFixed(1).replace(/\.0$/, ""); // Show one decimal place

  if (num >= 1e9) {
    return format(num / 1e9) + "B"; // Billion
  } else if (num >= 1e6) {
    return format(num / 1e6) + "M"; // Million
  } else if (num >= 1e3) {
    return format(num / 1e3) + "K"; // Thousand
  } else {
    return format(num); // Less than 1000, return the number as is
  }
}

export function useGetRequest(
  route: string,
  queryKey: string[]
): UseQueryResult<any, AxiosError<any>> {
  return useQuery({
    queryKey: queryKey,
    queryFn: async () => {
      const res = await apiClient.get(route);
      return res.data;
    },
    refetchOnWindowFocus: false,
  });
}

