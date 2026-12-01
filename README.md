# MOOD DIARY

Daily calendar to save how is your mood each day.

## HOW TO RUN IT?

STEPS:
1. Copy and paste the code in js/config.example.js to js/config.js.
2. Place API URL (/v1) and the Key provided.
3. Open in a Live Server

## STRUCTURE 

Each modules has one job:

· main.js i the conductor who listens to the click and connects the other modules.
· api.js is the eonly module that talks to the API
· state.js keeps the data of the app

When something happens, main.js asks api.js for the data, saves it and sate.js and draws the screen again.

· calendar.js, summary.js and entry-drawer.js only read from the state and draw 
· dates.js does the date calculations, and dom.js has small helpers to find and create elements.

## DEBUGGING NOTES

Always forgetting to add .js when I imported.
I have a debugg I couldn't handle when the error i because the status is offline I have an image (an exlclamation point) that its not charging because it depends on the internet connection.
Misspelling some functions and variables.

## WHAT I WOULD IMPROVE 

I think with time I will be allowed to do it with less codes or simplificated, I would like to add the option to delete an entry, not only update it. And of course it will be awesome to be a personal user and have an account with a password.


