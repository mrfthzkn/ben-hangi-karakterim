import { useMemo, useState } from "react";
import { DECK } from "./deck";
import "./styles.css";

type Mode = "1v1" | "2v2";
type Role = "host" | "player";
type Phase = "mode" | "role" | "lobby" | "game" | "result";
type Team = "A" | "B";

type Scores = Record<Team, number>;

const QUESTIONS_PER_ROUND = 10;
const JOIN_CODE = "BHK-5173";

const emptyScores: Scores = { A: 0, B: 0 };

export default function App() {
  const [mode, setMode] = useState<Mode | null>(null);
  const [role, setRole] = useState<Role | null>(null);
  const [phase, setPhase] = useState<Phase>("mode");
  const [playerTeam, setPlayerTeam] = useState<Team | null>(null);

  const [index, setIndex] = useState(0);
  const [scores, setScores] = useState<Scores>(emptyScores);
  const [showAnswer, setShowAnswer] = useState(false);

  const deck = useMemo(() => DECK.slice(0, QUESTIONS_PER_ROUND), []);
  const total = deck.length;

  const isFinished = index >= total;
  const currentTeam: Team = index % 2 === 0 ? "A" : "B";
  const isPlayerTurn = role === "player" && playerTeam === currentTeam;

  const currentCard = useMemo(() => {
    if (isFinished) return null;
    return deck[index];
  }, [deck, index, isFinished]);

  function resetAll() {
    setMode(null);
    setRole(null);
    setPhase("mode");
    setPlayerTeam(null);
    setIndex(0);
    setScores(emptyScores);
    setShowAnswer(false);
  }

  function startGame() {
    setIndex(0);
    setScores(emptyScores);
    setShowAnswer(false);
    setPhase("game");
  }

  function nextQuestion() {
    setShowAnswer(false);
    setIndex((i) => i + 1);
    if (index + 1 >= total) {
      setPhase("result");
    }
  }

  function onCorrect() {
    setScores((prev) => ({ ...prev, [currentTeam]: prev[currentTeam] + 1 }));
    nextQuestion();
  }

  function onWrong() {
    nextQuestion();
  }

  function winnerLabel() {
    if (scores.A > scores.B) return "Takım A Kazandı";
    if (scores.B > scores.A) return "Takım B Kazandı";
    return "Berabere";
  }

  return (
    <div className="container">
      <h1 className="h1">Ben Hangi Karakterim?</h1>

      {phase === "mode" && (
        <div className="card grid">
          <p className="meta">Oyun modu seç</p>
          <div className="row">
            <button
              onClick={() => {
                setMode("1v1");
                setPhase("role");
              }}
            >
              1 vs 1
            </button>
            <button
              onClick={() => {
                setMode("2v2");
                setPhase("role");
              }}
            >
              2 vs 2
            </button>
          </div>
        </div>
      )}

      {phase === "role" && (
        <div className="card grid">
          <p className="meta">Rolünü seç</p>
          <div className="row">
            <button
              onClick={() => {
                setRole("host");
                setPhase("lobby");
              }}
            >
              Host Ol
            </button>
          </div>

          <div className="row">
            <button
              onClick={() => {
                setRole("player");
                setPlayerTeam("A");
                setPhase("lobby");
              }}
            >
              Oyuncu (Takım A)
            </button>
            <button
              onClick={() => {
                setRole("player");
                setPlayerTeam("B");
                setPhase("lobby");
              }}
            >
              Oyuncu (Takım B)
            </button>
          </div>

          <div className="row">
            <button onClick={resetAll}>Geri</button>
          </div>
        </div>
      )}

      {phase === "lobby" && role === "host" && (
        <div className="card grid">
          <p className="meta">Oda kuruldu</p>
          <div className="twoCol">
            <div>
              <p className="label">Oda Kodu</p>
              <div className="pill">{JOIN_CODE}</div>
              <p className="footer">
                Oyuncular kod ile veya QR ile katilabilir.
              </p>
            </div>
            <div className="qr">QR CODE</div>
          </div>

          <div className="row" style={{ marginTop: 16 }}>
            <button onClick={startGame}>Oyunu Baslat</button>
            <button onClick={resetAll}>Iptal</button>
          </div>
        </div>
      )}

      {phase === "lobby" && role === "player" && (
        <div className="card grid">
          <p className="meta">Odaya katiliyorsun</p>
          <p>
            <span className="label">Oda Kodu:</span> {JOIN_CODE}
          </p>
          <p className="footer">
            Bu ekran mock. Gercek eslesmede baglanti burada yapilacak.
          </p>
          <div className="row">
            <button onClick={startGame}>Hazirim</button>
            <button onClick={resetAll}>Geri</button>
          </div>
        </div>
      )}

      {phase === "game" && currentCard && (
        <div className={`card grid ${isPlayerTurn ? "turnGlow" : ""}`.trim()}>
          <p className="meta">
            <span className="label">Soru:</span> {index + 1} / {total}
          </p>

          <div className="row" style={{ gap: 12 }}>
            <span className="pill">Mod: {mode}</span>
            <span className="pill">Sira: Takim {currentTeam}</span>
            {role === "player" && playerTeam && (
              <span className="pill">Sen: Takim {playerTeam}</span>
            )}
          </div>

          {(role === "host" || playerTeam === currentTeam) && (
            <div className="hint">
              <span className="label">Ipuclari:</span>
              <div className="hintList">
                {currentCard.hints.map((hint) => (
                  <div key={hint} className="hintItem">
                    {hint}
                  </div>
                ))}
              </div>
            </div>
          )}

          {role === "host" && (
            <>
              <div className="row" style={{ marginTop: 12 }}>
                <button onClick={() => setShowAnswer((v) => !v)}>
                  {showAnswer ? "Cevabi Gizle" : "Cevabi Goster"}
                </button>
              </div>

              {showAnswer && (
                <div className="answer">
                  <span className="label">Cevap:</span> {currentCard.answer}
                </div>
              )}

              <div className="row" style={{ marginTop: 14 }}>
                <button className="btn-green" onClick={onCorrect}>
                  Dogru
                </button>
                <button className="btn-red" onClick={onWrong}>
                  Yanlis
                </button>
              </div>

              <div className="scoreboard">
                <div>
                  <span className="label">Takim A</span>
                  <span className="scoreValue">{scores.A}</span>
                </div>
                <div>
                  <span className="label">Takim B</span>
                  <span className="scoreValue">{scores.B}</span>
                </div>
              </div>
            </>
          )}

          {role === "player" && (
            <div className="footer">
              {playerTeam === currentTeam
                ? "Sira sende. Cevabi soyle!"
                : "Sira diger takimda. Bekle."}
            </div>
          )}
        </div>
      )}

      {phase === "result" && (
        <div className="card grid">
          <p className="meta">Oyun Bitti</p>
          <h2 className="resultTitle">{winnerLabel()}</h2>
          <p className="resultDesc">
            Toplam {total} soru oynandi. Mod: {mode}
          </p>

          <div className="scoreboard">
            <div>
              <span className="label">Takim A</span>
              <span className="scoreValue">{scores.A}</span>
            </div>
            <div>
              <span className="label">Takim B</span>
              <span className="scoreValue">{scores.B}</span>
            </div>
          </div>

          <div className="row">
            <button onClick={resetAll}>Yeniden Basla</button>
          </div>
        </div>
      )}
    </div>
  );
}
