import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import ComponenteUno from './componets/ComponenteUno'
import ComponenteDos from './componets/ComponenteDos'
import ComponenteTres from './componets/ComponenteTres'


createRoot(document.getElementById("root")).render(
  <StrictMode>
    <section className="seccion-pricipal">
      <ComponenteUno />
      <div className="contenido-seccion">
        <ComponenteDos />
      </div>
    </section>
  </StrictMode>
);
