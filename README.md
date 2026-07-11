# To-Do List App

## About
A simple interactive to-do list web application built using HTML, CSS, and
vanilla JavaScript, developed as part of my first year studies at Richfield
Graduate Institute of Technology. The app allows users to add, complete, and
delete tasks, with all data saved to the browser's local storage so tasks
persist after the page is refreshed.

**Author:** Mokgethwa  
**Language:** HTML, CSS, JavaScript  
**Type:** Static Web App

---

## Features

- **Add Tasks** — type a task and click the Add button to add it to the list
- **Complete Tasks** — click a task to mark it as done (strikethrough with
  a green checkmark indicator)
- **Delete Tasks** — click the × button on any task to remove it
- **Persistent Storage** — tasks are saved to localStorage and remain after
  refreshing or closing the browser
- **Input Validation** — alerts the user if they try to add an empty task
- **Clean UI** — minimal black and white design with smooth interactions

---

## How to Run

### Requirements
- Any modern web browser (Chrome, Firefox, Edge)
- No server or installation required

### Steps
1. Download or clone the repository
2. Open `index.html` in your browser
3. Start adding tasks

---

## File Structure

| File       | Purpose                                    |
|------------|--------------------------------------------|
| index.html | Main HTML page                             |
| style.css  | Stylesheet for layout and design           |
| script.js  | Task logic and localStorage functionality  |
| README.md  | This file                                  |

---

## How It Works

1. User types a task into the input field and clicks **+ Add**
2. A new list item is created and appended to the list
3. Clicking a task toggles its **checked** class — marking it complete
4. Clicking the **×** removes the task from the list
5. Every change is saved to **localStorage** so data persists on refresh

---

## Notes

- This was one of my first JavaScript projects
- localStorage is used for data persistence — no backend or database required
- Tasks are stored as raw HTML in localStorage

---

*End of README*
