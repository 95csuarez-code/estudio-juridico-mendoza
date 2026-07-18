import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Estudio from './components/Estudio';
import Areas from './components/Areas';
import Proceso from './components/Proceso';
import Publicaciones from './components/Publicaciones';
import Contacto from './components/Contacto';
import Footer from './components/Footer';
import DemoPanel from './components/DemoPanel';

export default function App() {
  // Decisiones pendientes de la reunión de validación F3.
  const [opciones, setOpciones] = useState({
    aperturaTresFrases: true,
    textoReescrito: true,
    mostrarPublicaciones: true,
  });

  return (
    <>
      <Header verPublicaciones={opciones.mostrarPublicaciones} />
      <Hero aperturaTresFrases={opciones.aperturaTresFrases} />
      <Estudio textoReescrito={opciones.textoReescrito} />
      <Areas />
      <Proceso />
      {opciones.mostrarPublicaciones && <Publicaciones />}
      <Contacto />
      <Footer />
      <DemoPanel opciones={opciones} onChange={setOpciones} />
    </>
  );
}
