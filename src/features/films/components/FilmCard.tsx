import { Link } from "react-router"

const FilmCard = ({ path, filmId }: { path: string, filmId: number }) => {
    return (
        <article className="max-w-fit">
            <Link to={`/films/${filmId}`}>
                <img src={import.meta.env.VITE_STATIC_URL + path} alt={path + 'poster'}
                    className="w-72.5" />
            </Link>
            <aside className="bg-[#2B333C] uppercase text-center font-normal hover:bg-[#495461]">
                <Link to={`/sessions/${filmId}`} className="block h-full p-1">Sessões</Link>
            </aside>
        </article>
    )
}

export default FilmCard