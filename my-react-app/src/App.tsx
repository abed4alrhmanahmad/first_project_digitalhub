import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Specialists from "./components/Specialists";
import WhyChooseUs from "./components/WhyChooseUs";
import Stats from "./components/Stats";
import './App.css';

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />

      <Specialists />
      <WhyChooseUs />
      
    </>
  );
}

export default App;
