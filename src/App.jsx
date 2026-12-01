import './App.css';
import AnimalsSection from './components/AnimalsSection.jsx';
import CategorySection from './components/CategorySection.jsx';
import HeroSection from './components/HeroSection.jsx';
import SiteFooter from './components/SiteFooter.jsx';
import SiteHeader from './components/SiteHeader.jsx';
import VisitSection from './components/VisitSection.jsx';

function App() {
  return (
    <div className="site-shell" id="home">
      <SiteHeader />
      <main>
        <HeroSection />
        <CategorySection />
        <AnimalsSection />
        <VisitSection />
      </main>
      <SiteFooter />
    </div>
  );
}

export default App;
