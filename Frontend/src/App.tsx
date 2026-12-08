import { useState } from "react";
import pBranca from './assets/Adobe Express - file (1).png';


function Damas (){

  const criarTabuleiro = () =>
  Array.from({ length: 8 }, (_, r) =>
    Array.from({ length: 8 }, (_, c) =>
      (r + c) % 2 === 1 && r < 3 ? "preta" : (r + c) % 2 === 1 && r > 4 ? "vermelha" : null
    )
  );

  const [tabuleiro] = useState(criarTabuleiro);

  return(
    <div style={{ display: "grid", gridTemplateColumns: "repeat(8, 60px)" }}>
      {tabuleiro.map((linha, r) =>
        linha.map((peca, c) => (
          <div key={`${r}-${c}`} style={{ width: 60, height: 60, display: "flex", alignItems: "center", justifyContent: "center", background: (r + c) % 2 ? "#e80932" : "#eeeed2" }}>
            {peca && <div style={{ width: 44, height: 44, borderRadius: "50%", background: peca === "preta" ? "#222" : "#c0392b" }} />}
          </div>
        ))
      )}
    </div>
  );
}

export default Damas;