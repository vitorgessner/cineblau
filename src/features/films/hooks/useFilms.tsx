import { useQuery } from "@tanstack/react-query";
import {getDetailedFilms, getFilms} from "../utils/getFilms";

export const useFilms = () => {
    return useQuery({
        queryKey: ['films'],
        queryFn: getFilms
    });
}

export const useDetailedFilms = () => {
    return useQuery({
        queryKey: ['films'],
        queryFn: getDetailedFilms
    });
}