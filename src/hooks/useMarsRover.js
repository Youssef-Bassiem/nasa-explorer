import { useQuery } from "@tanstack/react-query";
import { getMarsRover } from "../utils/MarsRoverApi";
import { shuffleArray } from "../utils/cn";

export function useMarsRover() {
  const { data: marsRoverData, isLoading } = useQuery({
    queryKey: ["mars"],
    queryFn: () =>
      getMarsRover().then((data) => shuffleArray(data.photos.slice(0, 10))),
  });
  return { marsRoverData, isLoading };
}
