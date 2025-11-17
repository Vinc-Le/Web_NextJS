import Header from './Components/Header';
import Homes from './Components/Homes';
import About from './Components/About';
import Services from './Components/Services';
import Testimonial from './Components/Testimonial';
import Pokemon_and_Weather from './Components/Pokemon_and_Weather';
import Contact from './Components/Contact';
import ExchangeRate from './Components/ExchangeRate';
import Footer from './Components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <Homes />
      <About />
      <Services />
      <Testimonial />
      <Pokemon_and_Weather />
      <Contact />
      <ExchangeRate />
      <Footer />
    </>
  );
}