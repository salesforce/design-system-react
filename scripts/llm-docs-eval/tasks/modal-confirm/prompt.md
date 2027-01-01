Build a delete confirmation.

- Show a button "Delete record".
- The button opens the library's Modal with the heading "Delete record?" and the body text "This cannot be undone."
- The modal footer has two buttons: "Cancel" and "Delete".
- "Cancel", the modal's close button and the Escape key close the modal and delete nothing.
- "Delete" closes the modal and shows the text "Record deleted" on the page.

The app's entry file already calls `Settings.setAppElement`; do not call it in this component.
