import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Dental from './pages/Dental'; 
import Mukul from './pages/Mukul';
import PlanUp from './pages/PlanUp';
import Ranchos from './pages/Ranchos';
import TryFitness from './pages/TryFitness';

// Importamos los componentes necesarios para la página Home
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Technologies from "./components/Technologies";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function Home() {
  const proyectos = [
    { nombre: "DentalCare", ruta: "/dental", desc: "Clínica Integral Dental. Plataforma médica con gestión de servicios.", tipo: "Sitio Web" },
    { nombre: "Mukul Resort", ruta: "/mukul", desc: "Diseño premium e inmersivo para hotel de lujo.", tipo: "Diseño Exclusivo" },
    { nombre: "Plan Up Academy", ruta: "/planup", desc: "Plataforma corporativa enfocada en optimización operativa.", tipo: "Corporativo" },
    { nombre: "Los Ranchos", ruta: "/ranchos", desc: "Menú digital y presentación gastronómica.", tipo: "Gastronómico" },
    { nombre: "TryFitness", ruta: "/tryfitness", desc: "Interfaz moderna de planes, tarifas y comunidad deportiva.", tipo: "Fitness" }
  ];

  return (
    <div style={{ backgroundColor: '#0f172a', color: '#f1f5f9', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <Navbar />
      <Hero />
      <Technologies />
      <Projects />
      
      {/* Grid de Proyectos */}
      <section style={{ padding: '20px 20px 80px 20px', maxWidth: '1000px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '1.75rem', marginBottom: '40px', color: '#ffffff', textAlign: 'center', fontWeight: '800' }}>Proyectos Desarrollados</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '25px' }}>
          {proyectos.map((p, i) => (
            <div key={i} style={{ background: '#1e293b', padding: '30px', borderRadius: '16px', border: '1px solid #334155' }}>
              <span style={{ fontSize: '0.75rem', color: '#38bdf8', fontWeight: 'bold' }}>{p.tipo}</span>
              <h3 style={{ fontSize: '1.4rem', color: '#ffffff', margin: '15px 0' }}>{p.nombre}</h3>
              <p style={{ color: '#94a3b8', fontSize: '0.95rem', marginBottom: '25px' }}>{p.desc}</p>
              <Link to={p.ruta} style={{ textDecoration: 'none', background: '#38bdf8', color: '#0f172a', padding: '12px', borderRadius: '8px', display: 'block', textAlign: 'center', fontWeight: 'bold' }}>
                Explorar
              </Link>
            </div>
          ))}
        </div>
      </section>

      <Contact />
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dental" element={<Dental />} />
        <Route path="/mukul" element={<Mukul />} />
        <Route path="/planup" element={<PlanUp />} />
        <Route path="/ranchos" element={<Ranchos />} />
        <Route path="/tryfitness" element={<TryFitness />} />
      </Routes>
    </Router>
  );
}

