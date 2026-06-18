import Layout from './components/layout/Layout';
import Hero from './components/sections/Hero';
import Projects from './components/sections/Projects';
import Experience from './components/sections/Experience';
import Blog from './components/sections/Blog';

export default function App() {
  return (
    <Layout>
      <Hero />
      <Projects />
      <Experience />
      <Blog />
    </Layout>
  );
}
