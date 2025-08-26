import Paragraphe from "./Paragraphe";
import Message from "./Message";
import Resultat from "./resultat";
import "./App.css";
function App() {
  return (
    <>
      <Resultat phrase="bonjour dans le monde de react" />
      <Message message="message envoyé" />
      <Paragraphe text="Dans le react on travail avec les hooks" />
    </>
  );
}
export default App;
