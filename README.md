# Express Simple Server

A simple web application built with Node.js and the Express.js framework. This project demonstrates how to create a lightweight web server, handle different URL routes to serve multiple pages, and implement more advanced routing features.

This project was created as part of Lab 4.

## Technologies Used

Node.js - To run the JavaScript server-side environment.

Express.js - A web application framework for Node.js, used for:

Creating and managing the server.

Handling HTTP requests and responses.

Implementing the routing logic.

HTML & CSS - For structuring and styling the content of the web pages.

## Features

This server includes the following routes and features:

/ - The main home page.

/about - An "About Us" page.

/contact - A page with contact information.

/date - A dynamic page that displays the current server date and time.

/welcome/:name - A parameterised route that displays a personalised welcome message based on the name provided in the URL.

/chain - A chained route that uses two separate handlers to first log the request and then send the response, demonstrating middleware concepts.

404 Error Handling - A custom "Page Not Found" page is served for any route that is not defined.

## How to Install and Run Locally

To get this project running on your local machine, follow these steps.

### 1. Clone the repository

git clone <https://github.com/Ayymcn/04_express_33754168>
cd 04_express_12345678


### 2. Install dependencies

This project uses Express.js, which needs to be installed via npm.

npm install


### 3. Run the server

node index.js


You should see a message in your terminal confirming that the server is running on port 8000.

### 4. Open your browser

Visit https://www.doc.gold.ac.uk/usr/311/ to see the home page. You can then navigate to the other pages like /about, /contact, /date, /welcome/YourName, and /chain.

## Deployment to a Server (VM)

To run this application on a production server:

Clone the repository and cd into the project directory as shown above.

Run npm install to install the dependencies on the server.

Use forever to start the application in the background.

forever start index.js
