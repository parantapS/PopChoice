import express from "express";
import { getMovies, extractMoviesFromText } from '../services/processData.js';

const router = express.Router();

// set the app.post
router.get('/', async (req, res) => {
    console.log('We are in the result router method for movies');

    const queryData = req.session.movieQuery;

    if (!queryData) {
        return res.redirect("/");
    }

    // const query = `
    //     Favorite movie: ${queryData.favoriteMovie}
    //     Era: ${queryData.eraPreference}
    //     Tone: ${queryData.tonePreference}
    // `;

    const query  = buildQuery(queryData);

    console.log('query: ', query);

    let responseData;
    let movies = [];
    try {
        // responseData = await createAndStoreEmbeddings();
        responseData = await getMovies(query);
        console.log('BACKEND response', responseData);
    } catch (error) {
        console.log('Error in getMovies:', error);
        responseData = 'There was an error fetching movies.';
    }

    movies = extractMoviesFromText(responseData);
    console.log('moviesssssss', movies);

    // ensure movies is always an array
    if (!movies || !movies.length) {
        movies = [
            {
                title: 'Error getting a movie from API',
                description: 'No description available'
            }
        ];
    }

    //  render result.ejs with array of movies
    res.render('result', { movies });
});

function buildQuery(queryData) {

    return ` i want to watch a movie which is similar in style or casting to the movie ${queryData.favoriteMovie}. It should be a ${queryData.eraPreference} and it needs to be a ${queryData.tonePreference}`
}

// for testing.
// router.get("/result", (req, res) => {
//   res.render("result", {
//     movies: [
//       {
//         title: "The Big Lebowski",
//         description: "A hilarious cult classic that's dumb, fun, and iconic.",
//         image: "/images/lebowski.jpg"
//       }
//     ]
//   });
// });


export default router;
