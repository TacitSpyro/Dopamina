import { useState } from "react";
import pBranca from './assets/Adobe Express - file (2).png';
import pPreta from './assets/Sem título.png';



function Damas (){

  const criarTabuleiro = () =>
  Array.from({ length: 8 }, (_, r) =>
    Array.from({ length: 8 }, (_, c) =>
      (r + c) % 2 === 1 && r < 3 ? "preta" : (r + c) % 2 === 1 && r > 4 ? "branca" : null
    )
  );

  const [tabuleiro, setTabuleiro] = useState(criarTabuleiro);

  const imagens: Record<Cor, string> = {
    preta: pPreta,
    branca: pBranca,
  };

  const [selecionada, setSelecionada] = useState<Posicao | null>(null);

  type Cor = "preta" | "branca";
  type Casa = Cor | null;
  type Posicao = { r: number; c: number };

  function mover(origem: Posicao, destino: Posicao) {
    const novo = tabuleiro.map((linha) => [...linha]);
    novo[destino.r][destino.c] = novo[origem.r][origem.c];
    novo[origem.r][origem.c] = null;
    setTabuleiro(novo);
  }

  function movimentoValido(origem: Posicao, destino: Posicao): boolean {
    const destinoEhBranca = (destino.r + destino.c) % 2 === 0;
    if (destinoEhBranca) return false;

    const peca = tabuleiro[origem.r][origem.c];

    const voltando =
      (peca === "preta" && destino.r < origem.r) ||
      (peca === "branca" && destino.r > origem.r);
    if (voltando) return false;

    const ocupado = (tabuleiro[destino.r][destino.c] !== null);
    if (ocupado) return false;

    const horizontal = origem.r === destino.r;
    const longo = Math.abs(origem.r - destino.r) > 1;
    if (horizontal || longo) return false;;

    const diagonal = Math.abs(origem.c - destino.c) === 1;
    if (!diagonal) return false;

    return true;
  }

  function soltarNaCasa(r: number, c: number) {
    if (selecionada) {
      const destino = { r, c };
      if (movimentoValido(selecionada, destino)) {
        mover(selecionada, destino);
      }
      setSelecionada(null);
    }
  }

  return(
    <div style={{ display: "grid", gridTemplateColumns: "repeat(8, 110px)" }}>
      {tabuleiro.map((linha, r) =>
        linha.map((peca, c) => (
          <div key={`${r}-${c}`} style={{ width: 110, height: 110, display: "flex", alignItems: "center", justifyContent: "center", background: (r + c) % 2 ? "#e80932" : "#eeeed2" }}
          onDragOver={(e) => e.preventDefault()}
          onDrop={() => soltarNaCasa(r, c)}>
            {peca && <img
              src={imagens[peca]}
              alt={`peça ${peca}`}
              style={{ width: 154, height: 154, objectFit: "contain" }}
              draggable
              onDragStart={() => setSelecionada({ r, c })}
            />}
          </div>
        ))
      )}
    </div>
  );
}

export default Damas;