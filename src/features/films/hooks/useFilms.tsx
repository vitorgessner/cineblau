import { useQuery } from "@tanstack/react-query";
import getFilms from "../utils/getFilms";

const useFilms = () => {
    return useQuery({
        queryKey: ['films'],
        queryFn: getFilms
    });
}

export default useFilms;