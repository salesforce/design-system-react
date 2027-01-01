Build a small sign-up form with the library's components.

- An input with the visible label "Email". Keep its value in React state.
- When the input loses focus and the value is not a valid email, show the error "Enter a valid email" on the input, as the library shows field errors. Hide the error when the value becomes valid. A valid email matches `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`.
- A checkbox with the visible label "I agree to the terms". Keep its checked state in React state.
- A button "Submit". It is disabled until the email is valid and the checkbox is checked.
- Clicking "Submit" shows the text "Thanks!" on the page.
