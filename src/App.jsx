import Navbar from "./components/Navbar";
import Home from "./pages/Home.jsx";
import About  from "./pages/About.jsx";
import Element  from "./components/element.jsx";
import Motto from "./pages/Motto.jsx";
import Timeline from "./pages/Timeline.jsx";
import Galery from "./pages/Galery.jsx";
import Map from "./pages/Map.jsx";
import Dev from "./pages/Dev.jsx";
import Footer from "./components/footer.jsx";
import Aksara from "./pages/Aksara.jsx";
import './App.css';
function App() {
  return (
    <>
    <Navbar />
    <Home />
    <About />
    <Element />
    <Timeline />
    <Motto />
    <Galery />
    <Map />
    <Aksara />
    <Dev />
    <Footer />
    </>
  );
}

export default App;