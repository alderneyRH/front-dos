import { useState } from "react";
import "./ComponenteDos.css";
import ComponenteTres from "./ComponenteTres";

function ComponenteDos() {
  return (
    <section className="coponente-dos">

      <div className="componente-tarjeta">
        <ComponenteTres />
      </div>
        <div className="texto"><h2>COMPONENTE DOS</h2>
      </div> 
    </section>
  );
}
export default ComponenteDos;
