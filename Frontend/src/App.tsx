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

  const [historico, setHistorico] = useState<Casa[][][]>([]);

  const [vez, setVez] = useState<Cor>("preta");

  type Cor = "preta" | "branca";
  type Casa = Cor | null;
  type Posicao = { r: number; c: number };
  type Resultado = { valido: boolean; captura: Posicao | null };

  function desfazer() {
    if (historico.length === 0) return;
    const anterior = historico[historico.length - 1];
    setTabuleiro(anterior);
    setHistorico(historico.slice(0, -1));
    setVez(vez === "preta" ? "branca" : "preta");
  }

  function mover(origem: Posicao, destino: Posicao, captura: Posicao | null) {
    const novo = tabuleiro.map((linha) => [...linha]);
    novo[destino.r][destino.c] = novo[origem.r][origem.c];
    novo[origem.r][origem.c] = null;
    if (captura) novo[captura.r][captura.c] = null;
    setTabuleiro(novo);
  }

  function acharCaptura(origem: Posicao, destino: Posicao): Posicao | null {
    const meioR = (origem.r + destino.r) / 2;
    const meioC = (origem.c + destino.c) / 2;

    const peca = tabuleiro[origem.r][origem.c];
    const pecaDoMeio = tabuleiro[meioR][meioC];

    if (pecaDoMeio !== null && pecaDoMeio !== peca) {
      return { r: meioR, c: meioC };
    }
    return null;
  }

  function movimentoValido(origem: Posicao, destino: Posicao): Resultado{

    const destinoEhBranca = (destino.r + destino.c) % 2 === 0;
    if (destinoEhBranca) return { valido: false, captura: null }

    const peca = tabuleiro[origem.r][origem.c];

    if (peca !== vez) return { valido: false, captura: null }

    const voltando =
      (peca === "preta" && destino.r < origem.r) ||
      (peca === "branca" && destino.r > origem.r);
    if (voltando) return { valido: false, captura: null }

    const ocupado = (tabuleiro[destino.r][destino.c] !== null);
    if (ocupado) return { valido: false, captura: null }

    const horizontal = origem.r === destino.r;
    if (horizontal) return { valido: false, captura: null }
    
    if ((Math.abs(origem.r - destino.r) === 2) && (Math.abs(origem.c - destino.c) === 2)){
      const captura = acharCaptura(origem, destino);
      if (captura) return { valido: true, captura };
      return { valido: false, captura: null };
    }

    const longo = (Math.abs(origem.r - destino.r) > 1);
    const diagonal = (Math.abs(origem.c - destino.c) !== 1);
    if (longo || diagonal) return { valido: false, captura: null };
    
    return { valido: true, captura: null };
  }

  function soltarNaCasa(r: number, c: number) {
    if (selecionada) {
      const destino = { r, c };
      const resultado = movimentoValido(selecionada, destino);
      if (resultado.valido) {
        setHistorico([...historico, tabuleiro]);
        mover(selecionada, destino, resultado.captura);
        setVez(vez === "preta" ? "branca" : "preta");
      }
      setSelecionada(null);
    }
  }

  return(
    <>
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
      <button onClick={desfazer}>Desfazer</button>
    </>
  );
}

export default Damas;