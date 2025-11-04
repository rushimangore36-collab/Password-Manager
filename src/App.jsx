import "./App.css";
import Navbar from "./Navbar";
import Manager from "./Manager";
import Footer from "./Footer";

function App() {
  return (
    <div className="bg-blue-200 w-screen min-h-screen flex flex-col">
      <Navbar />
      <div className="grow">
        <Manager />
      </div>
      <Footer />
    </div>
  );
}

export default App;
