# Static Site — Form & Validation

A simple static web page built with pure HTML, CSS, and JavaScript without any frameworks or build tools.

## Project Explanation (The Four Parts)

### 1. HTML Structure (`index.html`)
The HTML file defines the semantic structure of the page using `<main>`, `<h1>` for the page heading, `<p>` for a short introduction, and a `<form>` containing two labeled inputs (`name` and `email`), dedicated `<span>` elements to display field-specific validation errors, a submit `<button>`, and a confirmation `<div>` for success feedback.

### 2. CSS Styling (`style.css`)
The stylesheet uses `box-sizing: border-box`, flexible widths (`width: 100%` with `max-width: 520px`), and readable system typography so the layout adapts smoothly without collapsing on narrow screens down to `375px`. It also defines a `:hover` state on the submit button, demonstrating how CSS cascade and specificity apply styles over the default button rules.

### 3. The `submit` Event (`script.js`)
In JavaScript, `form.addEventListener("submit", ...)` listens for form submission whether triggered by clicking the submit button or pressing Enter inside an input field. The handler inspects the `event` object, reads and validates the trimmed input values, displays clear error messages beside invalid fields, or renders a confirmation message directly into the DOM before resetting the form and returning focus to the first input.

### 4. Why `event.preventDefault()` Matters
By default, submitting an HTML `<form>` triggers a browser navigation request that reloads the entire page and wipes out JavaScript state and DOM changes. Calling `event.preventDefault()` cancels this default reload behavior so JavaScript can validate inputs, show error messages, and update the page dynamically in place.

## Running Locally

From your WSL terminal:

```bash
cd ~/static-site && python3 -m http.server 8000