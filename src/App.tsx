import Benefits from './components/Benefits';
import ContactUs from './components/ContactUs';
import Footer from './components/Footer';
import Home from './components/Home';
import NavBar from './components/NavBar';
import OurClasses from './components/OurClasses';
import ScrollToTop from './components/ScrollToTop/ScrollToTop';

function App() {
  return (
    <div className="app text-gray-500 bg-gray-50">
      <NavBar />
      <Home />
      <Benefits />
      <OurClasses />
      <ContactUs />
      <Footer />
      <ScrollToTop />
    </div>
  );
}

export default App;
