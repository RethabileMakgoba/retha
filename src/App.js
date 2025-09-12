
import './App.css';
import Navbar from './components/NavBar';
import HeroSection from './components/HeroSection';
import Summary from './components/Summary';
import ToolsSkills from './components/Tools&Skills';
import ContactMe from './components/ContactMe';
import Ribbon from './components/Ribbon';



function App() {
  return (
    <div className="App">
     <Navbar />
     <HeroSection />
     <Summary/>
     <ToolsSkills/>
     <ContactMe />
     <Ribbon />

    </div>
  );
}

export default App;
