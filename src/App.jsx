import ContactList from "./components/contactList/ContactList";
import Header from "./components/header/Header";
import { ToastContainer } from "react-toastify";
import ContactProvider from "./context/ContactContext";

function App() {
  return (
    <ContactProvider>
      <Header />
      <ContactList />
      <ToastContainer />
    </ContactProvider>
  );
}

export default App;
