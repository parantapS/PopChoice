import express from "express";

const router = express.Router();

/* GET Question View */
router.get("/", (req, res) => {
  res.render("question");
});

/* POST Question Data */
router.post("/question", (req, res) => {
  const { favoriteMovie, eraPreference, tonePreference } = req.body;

  console.log('QUESTION: ', req.body)

  // Store user input in session
  req.session.movieQuery = {
    favoriteMovie,
    eraPreference,
    tonePreference
  };

  // Move to result page
  res.redirect("/result");
});

export default router;
