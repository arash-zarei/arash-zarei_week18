# Contact Management App

## Technologies & Tools

- React.js
- JavaScript (ES6+)
- React Context API
- useReducer
- useState
- Formik (Form Management)
- Yup (Form Validation)
- JSON Server (Mock REST API)
- CSS Modules
- React Toastify
- Local Storage

## Features

- Add new contacts
- Edit existing contacts
- Delete individual contacts
- Select and delete multiple contacts
- Delete all contacts
- Search contacts by name, email, phone number, and job title
- Form validation using Yup
- Form management using Formik
- Data management using JSON Server
- Toast notifications for user actions

## State Management

The application uses React Context API and useReducer for centralized state management.

- **Context API:** Shares contact data and state across components.
- **useReducer:** Manages contact-related actions, including adding, editing, and deleting contacts.
- **useState:** Manages local component states, such as modal visibility, search input, and contact selection.
- **JSON Server:** Provides a mock REST API for managing contact data.
- **Local Storage:** Stores data locally in the browser.

## JSON Server Version

To access the version of the project that uses JSON Server, switch to the `json-server` branch:

```bash
git switch json-server
```

## Developer

**Arash Zarei**
