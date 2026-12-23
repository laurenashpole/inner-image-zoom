import Frameworks from './components/home/Frameworks';
import Hero from './components/home/Hero';
import Integrations from './components/home/Integrations';
import Product from './components/home/Product';
import Shell from './components/layout/Shell';

const Home = () => (
  <Shell activeLink="home">
    <Hero />
    <Frameworks />
    <Integrations />
    <Product />
  </Shell>
);

export default Home;
