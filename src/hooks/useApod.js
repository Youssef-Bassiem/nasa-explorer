import { useQuery } from "@tanstack/react-query";
import { getApod } from "../utils/ApodApi";

export function useApod() {
  const { data: apodData, isLoading } = useQuery({
    queryKey: ["apod"],
    queryFn: () => getApod(),
  });
  return { ...apodData, isLoading };
}
