// Setting up express router
const express = require("express");
const router = express.Router();

// HTML Pages

// A simple style block to be used by all pages for a consistent look
const style = `
    <style>
    body {
            font-family: Arial, sans-serif;
            background-color: #f0f2f5;
            color: #333;
            margin: 0;
            padding: 20px;
            }
    .container {
            max-width: 800px;
            margin: auto;
            background: #fff;
            padding: 20px;
            border-radius:8px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
            }
    h1 {
            color: #1877f2;
            }
    a {
            color: #1877f2;
            text-decoration: none;
            }
    a:hover {
            text-decoration: underline;
            }
    </style>`
    ;

// Home page HTML
const homePageHtml = `
    <!DOCTYPE html>
    <html>
    <head>
        <title>Home</title>
        ${style}
    </head>
    <body>
        <div class="container">
            <h1>Welcome to the Home Page!</h1>
            <p>This is a simple web server built with Express.js.</p>
            <p>Navigate to <a href="/about">/about</a>, 
            <a href="/contact">/contact</a>, 
            or <a href="/date">/date</a> to see other pages.</p>
        </div>
    </body>
    </html>`
    ;

// About page HTML
const aboutPageHtml = `
    <!DOCTYPE html>
    <html>
    <head>
        <title>About Us</title>
        ${style}
    </head>
    <body>
        <div class="container">
            <h1>About Us</h1>
            <p>This application demonstrates basic routing in 
            Express.</p>
            <p>Express is a minimal and flexible Node.js web 
            application framework that provides a robust set of 
            features for web and mobile applications.</p>
            <p><a href="/">Go back home</a>.</p>
        </div>
    </body>
    </html>`
    ;

// Contact page HTML
const contactPageHtml = `
    <!DOCTYPE html>
    <html>
    <head>
        <title>Contact</title>
        ${style}
    </head>
    <body>
        <div class="container">
            <h1>Contact Information</h1>
            <p>Want to get in touch ?
             Reach me via <a href = "https://github.com/Ayymcn">
             My Github Profile</a></p>
            <p><a href="/">Go back home</a>.</p>
        </div>
    </body>
    </html>`
    ;

// 404 Not found page HTML (non-existing routes)
const notFoundPageHtml = `
    <!DOCTYPE html>
    <html>
    <head>
        <title>404 Not Found</title>
        ${style}
    </head>
    <body>
        <div class="container">
            <h1>404</h1>
            <h1>Page Not Found</h1>
            <p>Sorry, the page you are looking for does not exist.</p>
            <p>Please check the URL or return to the 
            <a href="/">home page</a>.</p>
        </div>
    </body>
    </html>
 `
 ;

// Handling Routes
// We use router.get() instead of app.get()
router.get("/", (req, res) => res.send(homePageHtml));
router.get("/about", (req, res) => res.send(aboutPageHtml));
router.get("/contact", (req, res) => res.send(contactPageHtml));
router.get("/date", (req, res) => {
    // Creating a new Date object to get the current server date and time
    const currentDate = new Date();
    const datePageHtml = `
            <!DOCTYPE html>
        <html>
        <head>
            <title>Current Date</title>
            ${style}
        </head>
        <body>
            <div class="container">
                <h1>Current Date and Time</h1>
                <p>${currentDate.toString()}</p>
                <p><a href="/">Go back home</a>.</p>
            </div>
        </body>
        </html>`
        ;
        res.send(datePageHtml);
});
// Parameterised route for the extension task
router.get("/welcome/:name", (req, res) => {
    // Grabing the 'name' parameter from the URL
    const name = req.params.name;
    // Generating a personalised welcome page
    const welcomePageHtml = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Welcome</title>
            ${style}
        </head>
        <body>
            <div class="container">
                <h1>Welcome ${name}</h1>
                <p>This is a personalised welcome message just for you!</p>
                <p><a href="/">Go back home</a>.</p>
            </div>
        </body>
        </html>`;
    res.send(welcomePageHtml);
});

// Adding Chained route
const handler1 = (req, res, next) => {
    console.log("First handler: Logging request for /chain route . . .");
    // we can add data to the request object to passs it to the next handler
    req.requestTime = new Date().toISOString();
    next(); // Passing control to the next handler in the chain
};

// 2nd handler that sends the final res to the browser
const handler2 = (req, res) => {
    const chainPageHtml = `
    <!DOCTYPE html>
        <html>
        <head>
            <title>Chained Route</title>
            ${style}
        </head>
        <body>
            <div class="container">
                <h1>Chained Route</h1>
                <p>This response was generated by the *second* handler.</p>
                <p>The first handler ran and logged this request time to the console: ${req.requestTime}</p>
                <p><a href="/">Go back home</a>.</p>
            </div>
        </body>
        </html>`;
    res.send(chainPageHtml);    
};

router.get("/chain", [handler1, handler2]);

// Handling the non-existing routes
/* Instead of giving a single path to get for the error 
    handling (it doesn't fix our issue as we've got many 
    many non-existing routes), we use a different approach
*/
router.use((req, res) => {
    res.status(404).send(notFoundPageHtml);
});


// Exporting the router object so index.js can access it
module.exports = router;