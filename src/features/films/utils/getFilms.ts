import axios from 'axios';

interface IFilm {
    id: number,
    title: string,
    synopsis: string,
    premiere: string,
    rating: number,
    duration: number,
    posterPath: string
}

interface IDetailedFilm extends IFilm {
    directors?: Array<{filmId: number, directorId: number}>
    cast?: Array<{filmId: number, actorId: number}>
    genres?: Array<{filmId: number, genreId: number}>
}

export const getFilms = async (): Promise<IFilm[]> => {
    const response = await axios.get('http://localhost:3000/api/film')

    console.log(response.status, response.statusText);

    if (!response.data) throw new Error('Error fetching data')

    return response.data.films;
}

export const getDetailedFilms = async (): Promise<IDetailedFilm[]> => {
    const response = await axios.get('http://localhost:3000/api/film/detailed')

    console.log(response.status, response.statusText);

    if (!response.data) throw new Error('Error fetching data')

    return response.data.films;
}