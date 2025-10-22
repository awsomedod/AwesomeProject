import axios from 'axios';

export const TMDB_CONFIG = {
    BASE_URL: 'https://api.themoviedb.org/3',
    API_KEY: "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmZWEyNmRlMmIwOTc4NTcyMjc2M2Y2NDgwYWM0MzI2OSIsIm5iZiI6MTc1OTQ3NTY4OS4yNDUsInN1YiI6IjY4ZGY3N2U5OWE1NDI4NTVhYTNiOGI4OCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.H8xbrcnqyJfLr73l5JFpManFBc1mWi8nz8jt9TUzmoI",
    HEADERS: {
        accept: 'application/json',
        Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmZWEyNmRlMmIwOTc4NTcyMjc2M2Y2NDgwYWM0MzI2OSIsIm5iZiI6MTc1OTQ3NTY4OS4yNDUsInN1YiI6IjY4ZGY3N2U5OWE1NDI4NTVhYTNiOGI4OCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.H8xbrcnqyJfLr73l5JFpManFBc1mWi8nz8jt9TUzmoI'
    }
}

// Create a reusable axios instance
const tmdb = axios.create({
    baseURL: TMDB_CONFIG.BASE_URL,
    headers: TMDB_CONFIG.HEADERS
  });
  
  export const fetchMovies = async ({ query, page = 1 }: { query: string; page?: number }) => {
    const endpoint = query
      ? `/search/movie?query=${encodeURIComponent(query)}&page=${page}`
      : `/discover/movie?sort_by=popularity.desc&page=${page}`;
  
    try {
      const response = await tmdb.get(endpoint);
      return response.data.results;
    } catch (error: any) {
      console.error('Error fetching movies:', error.message);
      throw new Error('Failed to fetch movies');
    }
  };
// const url = 'https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc';
// const options = {
//   method: 'GET',
//   headers: {
//     accept: 'application/json',
//     Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmZWEyNmRlMmIwOTc4NTcyMjc2M2Y2NDgwYWM0MzI2OSIsIm5iZiI6MTc1OTQ3NTY4OS4yNDUsInN1YiI6IjY4ZGY3N2U5OWE1NDI4NTVhYTNiOGI4OCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.H8xbrcnqyJfLr73l5JFpManFBc1mWi8nz8jt9TUzmoI'
//   }
// };

// fetch(url, options)
//   .then(res => res.json())
//   .then(json => console.log(json))
//   .catch(err => console.error(err));