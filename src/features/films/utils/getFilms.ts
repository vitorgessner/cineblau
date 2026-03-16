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

const getFilms = async (): Promise<IFilm[]> => {
    const response = await axios.get('http://localhost:3000/api/film')

    console.log(response.status, response.statusText);

    if (!response.data) throw new Error('Error fetching data')

    return response.data.films;
}

export default getFilms;