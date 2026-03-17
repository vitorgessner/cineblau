import { Link } from "react-router";
import { useDetailedFilms } from "../hooks/useFilms"

const Films = () => {
    const { data: films, isLoading, isError, error } = useDetailedFilms();

    if (isLoading) return <p>Loading...</p>

    if (isError) {
        console.log(error.stack)
        return <p>{error.message} + {error.stack} + {error.name}</p>
    }

    return (
        <ul className="flex flex-col items-center justify-center gap-4 mt-30">
            {films?.map(film =>
                <li key={film.id}>
                    <article className="flex max-w-253.75 bg-[#2B333C] p-4 pr-6 gap-4">
                        <Link to={`/films/${film.id}`} className="min-w-72.5 max-w-72.5">
                            <img src={import.meta.env.VITE_STATIC_URL + film.posterPath} alt={film.title} className="w-full" />
                        </Link>
                        <div className="flex flex-col justify-between">
                            <h2 className="text-3xl font-bold">{film.title}</h2>
                            <p><span className="text-xl font-bold">Director: </span>{film.directors?.map(director => director.directorId)}</p>
                            <p><span className="text-xl font-bold">Cast: </span> {film.cast?.map(actor => actor.actorId).join(', ')}</p>
                            <p className="text-justify"><span className="text-xl font-bold">Synopsis: </span> {film.synopsis}</p>
                            <p><span className="text-xl font-bold">Premiere: </span> {film.premiere}</p>
                        </div>
                    </article>
                </li>
            )}
        </ul>
    )
}

export default Films;