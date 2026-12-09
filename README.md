# Shopping Cart

## Project Overview
Catalogue of products with shopping cart

## Features
Includes list of products with prices, and the ability to add and remove from a shopping cart along with 
a cart price total and a cart item total. The add to cart feature checks for duplicate items or items with no corresponding id to the products.

## Technologies Used
React + Vite using Javascript. 

## Installation and Setup
Open up the folder in a code viewer like VS Code, install Node.js if not already installed, use the terminal to download dependencies using the command `npm install`. Then set up the development server using `npm run dev`. After the set up, copy the url from the terminal into the browser to view the react project.  

## Usage
Click add to cart, click remove from cart.

## Testing
Have done manual testing to make sure no duplicates can be added to the shopping cart, as well as added a test button to check if invalid id's are also handled. Did regression testing to make sure features remain working even after changes to code. 

## Known Limitations
Only allows for adding and removing from shopping cart, no checkout or greater product catalogue available.