# G-tick-App G-Tick

A TickTick-inspired to-do app with a landing page, signup and login pages, and a task manager. Built with plain HTML, CSS and JavaScript as a practice project, and not affiliated with TickTick.

Pages
Page	File	What it does
Landing page	index.html	Marketing page with tabs, a scroll slider, and a mobile menu
Sign up	signup.html	Form with validation, saves the user in the browser
Log in	login.html	Checks the email against the saved user
App	todo-<img width="1357" height="623" alt="Screenshot 2026-11-30 101518" src="https://github.com/user-attachments/assets/970a4447-f85b-4c5d-95b1-79c6be05402d" />
app.html	The to-do app
Features

To-do app

Add, complete and delete tasks
Edit a task's title and write notes for it
Today and Inbox views with live counters
Due date picker, with a Completed section
Dark and light mode
Tasks, theme and user are saved in localStorage
Responsive layout: sidebar becomes a drawer and the detail panel becomes a full-screen page on phones

Landing page

Tabbed "Powerful features" section driven by a JavaScript data object
CSS scroll-snap slider with arrow buttons
Frosted-glass fixed header and a mobile dropdown menu
Responsive for desktop, tablet (481-1034px) and phone (up to 480px)

Signup and login

Per-field validation with clear error messages
Show/hide password button
Redirects to the app after success, with the user's initial shown on the avatar
Built with

HTML, CSS (Flexbox, Grid, CSS variables, media queries) and vanilla JavaScript. Icons are from Font Awesome.

Run it locally
Clone the repo or download the files.
Open the folder in VS Code and start the Live Server extension on index.html.

No install or build step is needed.

What I learned
Keeping data in one place (state) and redrawing the screen from it with a render() function
Event delegation: one listener on a list instead of one on every item
map, filter and find for updating arrays without mutating them
Saving and loading with localStorage and JSON
Form validation and redirects
Theming with CSS variables, and responsive design with media queries 

<img width="1358" height="617" alt="Screenshot 2026-11-30 101836" src="https://github.com/user-attachments/assets/91ba584b-c0cf-4bfb-9bbb-62a87ca8447c" />
<img width="1226" height="609" alt="Screenshot 2026-11-30 101651" src="https://github.com/user-attachments/assets/838accb7-5e70-455d-bc54-99879a8325b2" />

Known limitations
Login is simulated. There is no backend. Signup saves the name and email in the browser, and login only checks the email. Passwords are validated but never stored.
Google sign in is a placeholder.
Data lives in your browser only. It isn't synced across devices.
Landing page text, reviews and images are placeholders for practice.
Next steps
Next 7 Days view
Priority levels and tags
A real backend with proper authentication
