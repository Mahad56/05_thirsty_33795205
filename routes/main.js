const express = require("express");
const router = express.Router();

// Define our data
var shopData = {
  shopName: "Mahad's Late Night Off-Licence",
  productCategories: ["Prime", "Ice Tea", "Oreo Milkshake", "Mystery Can"],
  shops: [
    { location: "Fulham", manager: "Sara Khan", address: "21 Effie Rd, London SW6 1EN" },
    { location: "Knightsbridge", manager: "Manahil", address: "13A Glebe Pl, London SW3 5LB" },
    { location: "Chelsea", manager: "James Patel", address: "13 Sloane Ave, London SW3 3JD" }
  ]
};



// routes
// Home page – displays product list
router.get("/", (req, res) => {
    res.render("index.ejs", shopData);
});
// About page – lists shop locations
router.get("/about", (req, res) => {
    res.render("about.ejs", shopData);
});
// Search page – GET form
router.get("/search", (req, res) => {
    res.render("search.ejs", shopData);
});

// Handle GET search form results
router.get('/search_result', (req, res) => {
  // show the query object (for testing)
  console.log(req.query);

  // Friendly message output
  res.send(
    "You searched for " +
      req.query.search_text +
      " in " +
      req.query.category
  );
});

// Register page (GET)
router.get("/register", (req, res) => {
  res.render("register.ejs", shopData);
});

// Handle POST from register form
router.post("/registered", (req, res) => {
  const { first, last, email } = req.body;

  // Simple email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.send("Invalid email address, please try again.");
  }

  res.send(`Hello ${first} ${last}, your email (${email}) has been registered!`);
});

// Survey page (GET)
router.get('/survey', (req, res) => {
  res.render('survey.ejs', shopData);
});

// Handle survey form (POST)
router.post('/survey_submitted', (req, res) => {
  const { first, last, email, age, drinkCategory, student } = req.body;

  res.send(`
    <h1>Thank you for completing the survey, ${first} ${last}!</h1>
    <p>Email: ${email}</p>
    <p>Age: ${age}</p>
    <p>Favourite drink category: ${drinkCategory}</p>
    <p>Student: ${student ? "Yes" : "No"}</p>
    <p><a href="/">Return to Home</a></p>
  `);
});



module.exports = router;
