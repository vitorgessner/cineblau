import { useQuery } from "@tanstack/react-query";
import getFilms from "../utils/getFilms";
import FilmCard from "./FilmCard";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

const Index = () => {
    const { data: films, isLoading, isError, error, } = useQuery({
        queryKey: ['films'],
        queryFn: getFilms
    });

    if (isLoading) return <p>Loading...</p>

    if (isError) {
        console.log(error.stack)
        return <p>{error.message} + {error.stack} + {error.name}</p>
    }

    return (
        <Carousel opts={{ loop: true }} className="flex justify-center items-center">
            <CarouselContent className="ml-13">
            {films?.map((film) => {
                return (
                    <CarouselItem className="basis-1/5 -pl-1">
                        <FilmCard key={film.id} path={film.posterPath} filmId={film.id} />
                    </CarouselItem>
                )
            })}
            </CarouselContent>
            <CarouselPrevious className="dark"/>
            <CarouselNext className="dark"/>
        </Carousel>
    )
}

export default Index;