export const reducer = (state, action) => {
  switch (action.type) {
    case "SET_CONTACTS":
      return action.payload;

    case "ADD_CONTACT":
      return [...state, action.payload];

    case "REMOVE_CONTACT":
      return state.filter((contact) => contact.id !== action.payload);

    case "EDIT_CONTACT":
      return state.map((contact) =>
        contact.id === action.payload.id ? action.payload : contact,
      );

    case "REMOVE_ALL_CONTACT":
      return state.filter((contact) => !action.payload.includes(contact.id));

    default:
      return state;
  }
};
