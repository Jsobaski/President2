import { useState, useEffect } from 'react';
import { scenarios } from './scenarios';
import { INITIAL_STATS, applyEffects, overallApproval, electionResult, finalGrade, encodeShareState, decodeShareState } from './gameEngine';
import './App.css';

const SCREENS = {
  INTRO: 'intro',
  SCENARIO: 'scenario',
  RESULT: 'result',
  ELECTION: 'election',
  SECOND_TERM: 'second_term',
  FINAL: 'final',
  SHARE: 'share',
};

const YEAR_LABELS = ['First Year in Office', 'Second Year', 'Third Year', 'Final Year — Election Ahead'];

export default function App() {
  const [screen, setScreen] = useState(SCREENS.INTRO);
  const [stats, setStats] = useState(INITIAL_STATS);
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [lastChoice, setLastChoice] = useState(null);
  const [gameLog, setGameLog] = useState([]);
  const [term, setTerm] = useState(1);
  const [electionData, setElectionData] = useState(null);
  const [finalData, setFinalData] = useState(null);
  const [playerName, setPlayerName] = useState('');
  const [shareMsg, setShareMsg] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const shared = params.get('share');
    if (shared) {
      const data = decodeShareState(shared);
      if (data?.finalData) {
        setFinalData(data.finalData);
        setPlayerName(data.playerName || 'Your friend');
        setScreen(SCREENS.FINAL);
      }
    }
  }, []);

  const currentYear = scenarioIndex < scenarios.length ? scenarios[scenarioIndex].year : 4;
  const yearScenarios = scenarios.filter(s => s.year === currentYear);
  const startOfYear = scenarios.findIndex(s => s.year === currentYear);
  const yearProgress = scenarioIndex - startOfYear + 1;

  function handleChoice(choiceIdx) {
    const scenario = scenarios[scenarioIndex];
    const choice = scenario.choices[choiceIdx];
    const newStats = applyEffects(stats, choice.effects);
    setStats(newStats);
    setLastChoice({ scenario, choice, newStats, prevStats: stats });
    setGameLog(prev => [...prev, { scenarioId: scenario.id, title: scenario.title, choice: choice.text }]);
    setScreen(SCREENS.RESULT);
  }

  function handleNextAfterResult() {
    const next = scenarioIndex + 1;
    if (next >= scenarios.length) {
      const result = electionResult(stats);
      setElectionData({ result, stats, term });
      setScreen(SCREENS.ELECTION);
    } else {
      setScenarioIndex(next);
      setScreen(SCREENS.SCENARIO);
    }
  }

  function handleElectionContinue(won) {
    if (won && term === 1) {
      setTerm(2);
      setScreen(SCREENS.SECOND_TERM);
    } else {
      const grade = finalGrade(stats);
      const fd = { grade, stats, term, reelected: won && term === 1, playerName };
      setFinalData(fd);
      setScreen(SCREENS.FINAL);
    }
  }

  function handleStartSecondTerm() {
    const grade = finalGrade(stats);
    const fd = { grade, stats, term: 2, reelected: true, playerName };
    setFinalData(fd);
    setScreen(SCREENS.FINAL);
  }

  function handleShare() {
    if (!finalData) return;
    const encoded = encodeShareState({ finalData, playerName });
    const url = `${window.location.origin}${window.location.pathname}?share=${encoded}`;
    setShareMsg(url);
    setScreen(SCREENS.SHARE);
  }

  function handleCopy() {
    navigator.clipboard.writeText(shareMsg).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  }

  function handleRestart() {
    setStats(INITIAL_STATS);
    setScenarioIndex(0);
    setLastChoice(null);
    setGameLog([]);
    setTerm(1);
    setElectionData(null);
    setFinalData(null);
    setPlayerName('');
    setShareMsg('');
    window.history.replaceState({}, '', window.location.pathname);
    setScreen(SCREENS.INTRO);
  }

  const isSharedView = !!new URLSearchParams(window.location.search).get('share');

  return (
    <div className="app">
      {screen === SCREENS.INTRO && (
        <IntroScreen onStart={(name) => { setPlayerName(name); setScreen(SCREENS.SCENARIO); }} />
      )}
      {screen === SCREENS.SCENARIO && (
        <ScenarioScreen
          scenario={scenarios[scenarioIndex]}
          stats={stats}
          yearLabel={YEAR_LABELS[currentYear - 1]}
          yearProgress={yearProgress}
          totalYearScenarios={yearScenarios.length}
          scenarioIndex={scenarioIndex}
          total={scenarios.length}
          onChoice={handleChoice}
          playerName={playerName}
        />
      )}
      {screen === SCREENS.RESULT && lastChoice && (
        <ResultScreen
          scenario={lastChoice.scenario}
          choice={lastChoice.choice}
          newStats={lastChoice.newStats}
          prevStats={lastChoice.prevStats}
          onNext={handleNextAfterResult}
        />
      )}
      {screen === SCREENS.ELECTION && electionData && (
        <ElectionScreen
          data={electionData}
          playerName={playerName}
          onContinue={handleElectionContinue}
        />
      )}
      {screen === SCREENS.SECOND_TERM && (
        <SecondTermScreen playerName={playerName} stats={stats} onContinue={handleStartSecondTerm} />
      )}
      {screen === SCREENS.FINAL && finalData && (
        <FinalScreen
          data={finalData}
          playerName={playerName}
          onShare={handleShare}
          onRestart={handleRestart}
          isSharedView={isSharedView}
        />
      )}
      {screen === SCREENS.SHARE && (
        <ShareScreen url={shareMsg} copied={copied} onCopy={handleCopy} onBack={() => setScreen(SCREENS.FINAL)} />
      )}
    </div>
  );
}

// ── INTRO ──────────────────────────────────────────────────────────────────
function IntroScreen({ onStart }) {
  const [name, setName] = useState('');
  return (
    <div className="screen intro-screen">
      <div className="seal">🏛️</div>
      <h1>Presidential<br />Simulator</h1>
      <p className="subtitle">You've just been elected President of the United States. Your decisions over the next four years will shape the nation — and determine if you earn a second term.</p>
      <div className="intro-stakes">
        <div className="stake-item">📊 Track 6 national indicators</div>
        <div className="stake-item">🗳️ Face a real election at year 4</div>
        <div className="stake-item">📜 Receive your presidential grade</div>
        <div className="stake-item">📱 Share your results with friends</div>
      </div>
      <div className="name-input-group">
        <input
          className="name-input"
          placeholder="Your name, Mr./Madam President"
          value={name}
          onChange={e => setName(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && name.trim() && onStart(name.trim())}
          maxLength={30}
        />
      </div>
      <button
        className="btn-primary btn-large"
        disabled={!name.trim()}
        onClick={() => onStart(name.trim())}
      >
        Take the Oath of Office
      </button>
    </div>
  );
}

// ── SCENARIO ───────────────────────────────────────────────────────────────
function ScenarioScreen({ scenario, stats, yearLabel, yearProgress, totalYearScenarios, scenarioIndex, total, onChoice, playerName }) {
  const approval = overallApproval(stats);
  return (
    <div className="screen scenario-screen">
      <div className="top-bar">
        <div className="year-badge">{yearLabel}</div>
        <div className="approval-badge" style={{ background: approvalColor(approval) }}>
          {approval}% Approval
        </div>
      </div>

      <div className="progress-row">
        <span className="progress-label">Year {scenario.year} — Issue {yearProgress} of {totalYearScenarios}</span>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${(yearProgress / totalYearScenarios) * 100}%` }} />
        </div>
      </div>

      <div className="stats-strip">
        {[
          { label: '💰', title: 'Economy', key: 'economy' },
          { label: '📚', title: 'Education', key: 'education' },
          { label: '🏥', title: 'Healthcare', key: 'healthcare' },
          { label: '🌿', title: 'Environment', key: 'environment' },
          { label: '🛡️', title: 'Security', key: 'security' },
          { label: '⚖️', title: 'Equity', key: 'equity' },
        ].map(({ label, title, key }) => (
          <div key={key} className="stat-chip" title={title}>
            <span className="stat-chip-emoji">{label}</span>
            <div className="stat-mini-bar">
              <div className="stat-mini-fill" style={{ width: `${stats[key]}%`, background: statColor(stats[key]) }} />
            </div>
            <span className="stat-chip-val">{Math.round(stats[key])}</span>
          </div>
        ))}
      </div>

      <div className="scenario-card">
        <div className="scenario-number">Issue {scenarioIndex + 1} of {total}</div>
        <h2 className="scenario-title">{scenario.title}</h2>
        <p className="scenario-situation">{scenario.situation}</p>
      </div>

      <div className="choices">
        <div className="choices-label">President {playerName}, your decision:</div>
        {scenario.choices.map((choice, i) => (
          <button key={i} className="choice-btn" onClick={() => onChoice(i)}>
            <span className="choice-letter">{String.fromCharCode(65 + i)}</span>
            <span className="choice-text">{choice.text}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

// ── RESULT ─────────────────────────────────────────────────────────────────
function ResultScreen({ scenario, choice, newStats, prevStats, onNext }) {
  const effectEntries = Object.entries(choice.effects);
  return (
    <div className="screen result-screen">
      <div className="result-header">
        <div className="result-icon">📰</div>
        <h2>Breaking News</h2>
        <div className="result-scenario-title">{scenario.title}</div>
      </div>

      <div className="decision-recap">
        <div className="decision-label">Your decision:</div>
        <div className="decision-text">"{choice.text}"</div>
      </div>

      <div className="consequence-box">
        <div className="consequence-label">What happened:</div>
        <p className="consequence-text">{choice.consequence}</p>
      </div>

      <div className="effects-grid">
        {effectEntries.map(([key, val]) => (
          <div key={key} className={`effect-chip ${val >= 0 ? 'positive' : 'negative'}`}>
            <span className="effect-icon">{val >= 0 ? '▲' : '▼'}</span>
            <span className="effect-label">{STAT_NAMES[key] || key}</span>
            <span className="effect-val">{val >= 0 ? '+' : ''}{val}</span>
          </div>
        ))}
      </div>

      <button className="btn-primary" onClick={onNext}>Continue →</button>
    </div>
  );
}

// ── ELECTION ───────────────────────────────────────────────────────────────
function ElectionScreen({ data, playerName, onContinue }) {
  const { result, stats } = data;
  const approval = overallApproval(stats);

  const marginText = {
    landslide: 'a historic landslide',
    comfortable: 'a comfortable margin',
    squeaker: 'a razor-thin margin',
    close: 'a close race',
    decisive: 'a decisive loss',
  };

  return (
    <div className="screen election-screen">
      <div className="election-header">
        <div className="election-icon">{result.win ? '🎉' : '📦'}</div>
        <h2>Election Night</h2>
        <div className="approval-display">Final Approval: <strong>{approval}%</strong></div>
      </div>

      <div className={`election-result-card ${result.win ? 'win' : 'lose'}`}>
        <div className="result-headline">{result.win ? 'RE-ELECTED!' : 'DEFEATED'}</div>
        {result.win ? (
          <p>President {playerName} wins a second term by {marginText[result.margin]}. The American people have spoken — your leadership earned four more years.</p>
        ) : (
          <p>President {playerName} loses re-election by {marginText[result.margin]}. The voters have decided it's time for a change.</p>
        )}
      </div>

      <div className="class-breakdown">
        <h4>How each class voted:</h4>
        {[
          { label: 'Working Class', key: 'lowerApproval' },
          { label: 'Middle Class', key: 'middleApproval' },
          { label: 'Upper Class', key: 'upperApproval' },
          { label: 'Elite / Donors', key: 'eliteApproval' },
        ].map(({ label, key }) => (
          <div key={key} className="class-row">
            <span className="class-label">{label}</span>
            <div className="class-bar-track">
              <div className="class-bar-fill" style={{ width: `${stats[key]}%`, background: approvalColor(stats[key]) }} />
            </div>
            <span className="class-pct">{Math.round(stats[key])}%</span>
          </div>
        ))}
      </div>

      <button className="btn-primary" onClick={() => onContinue(result.win)}>
        {result.win ? 'Begin Second Term →' : 'See Your Presidential Grade →'}
      </button>
    </div>
  );
}

// ── SECOND TERM ────────────────────────────────────────────────────────────
function SecondTermScreen({ playerName, stats, onContinue }) {
  const grade = finalGrade(stats);
  return (
    <div className="screen second-term-screen">
      <div className="seal">🏛️</div>
      <h2>Second Term Begins</h2>
      <p className="subtitle">
        President {playerName}, you've earned a second term. Four more years, deeper challenges, and a legacy to cement.
      </p>

      <div className="mini-grade-preview">
        <div className="mini-grade-label">End of Term 1 Standing:</div>
        <div className="mini-grade-letter">{grade.letter}</div>
        <div className="mini-grade-score">Score: {grade.overall}/100</div>
        <div className="mini-grade-rank">{grade.historicRank.comparison}</div>
      </div>

      <p className="second-term-note">
        Your second term will be evaluated on your full 8-year record. The decisions you made in Term 1 set the stage — for better or worse.
      </p>

      <button className="btn-primary btn-large" onClick={onContinue}>
        See Full Presidential Report Card →
      </button>
    </div>
  );
}

// ── FINAL ──────────────────────────────────────────────────────────────────
function FinalScreen({ data, playerName, onShare, onRestart, isSharedView }) {
  const { grade, stats, term, reelected } = data;
  const name = data.playerName || playerName;

  return (
    <div className="screen final-screen">
      <div className="final-header">
        <div className="final-seal">🏛️</div>
        <h2>Presidential Report Card</h2>
        <div className="final-name">President {name}</div>
        <div className="final-term-info">
          {reelected ? '2-Term President · 8 Years in Office' : '1-Term President · 4 Years in Office'}
        </div>
      </div>

      <div className="overall-grade">
        <div className="overall-letter" style={{ color: letterColor(grade.letter) }}>{grade.letter}</div>
        <div className="overall-score">{grade.overall} / 100</div>
        <div className="historic-rank">{grade.historicRank.rank} · {grade.historicRank.comparison}</div>
      </div>

      <div className="grade-categories">
        {grade.categories.map(cat => (
          <div key={cat.label} className="grade-row">
            <span className="grade-cat-label">{cat.label}</span>
            <div className="grade-bar-track">
              <div className="grade-bar-fill" style={{ width: `${cat.score}%`, background: statColor(cat.score) }} />
            </div>
            <span className="grade-cat-score">{cat.score}</span>
            <span className="grade-cat-letter" style={{ color: letterColor(cat.letter) }}>{cat.letter}</span>
          </div>
        ))}
      </div>

      <div className="approval-section">
        <h4>Final Approval Ratings</h4>
        {[
          { label: 'Working Class', key: 'lowerApproval' },
          { label: 'Middle Class', key: 'middleApproval' },
          { label: 'Upper Class', key: 'upperApproval' },
          { label: 'Elite / Donors', key: 'eliteApproval' },
        ].map(({ label, key }) => (
          <div key={key} className="class-row">
            <span className="class-label">{label}</span>
            <div className="class-bar-track">
              <div className="class-bar-fill" style={{ width: `${stats[key]}%`, background: approvalColor(stats[key]) }} />
            </div>
            <span className="class-pct">{Math.round(stats[key])}%</span>
          </div>
        ))}
      </div>

      <div className="final-verdict">
        <strong>Historical Verdict:</strong> {historicalVerdict(grade.overall, reelected)}
      </div>

      {!isSharedView && (
        <div className="final-actions">
          <button className="btn-share" onClick={onShare}>📱 Share My Results</button>
          <button className="btn-secondary" onClick={onRestart}>Play Again</button>
        </div>
      )}
      {isSharedView && (
        <div className="challenge-banner">
          <p>Think you can do better than President {name}?</p>
          <button className="btn-primary" onClick={onRestart}>Take the Challenge →</button>
        </div>
      )}
    </div>
  );
}

// ── SHARE ──────────────────────────────────────────────────────────────────
function ShareScreen({ url, copied, onCopy, onBack }) {
  return (
    <div className="screen share-screen">
      <div className="share-icon">📱</div>
      <h2>Share Your Presidency</h2>
      <p>Send this link to a friend — they'll see your report card and can play their own game to compare scores!</p>
      <div className="share-url-box">
        <span className="share-url-text">{url.length > 55 ? url.slice(0, 55) + '…' : url}</span>
      </div>
      <button className="btn-primary btn-large" onClick={onCopy}>
        {copied ? '✓ Copied!' : '📋 Copy Link'}
      </button>
      <p className="share-note">Anyone with this link can view your results and play their own game to compare.</p>
      <button className="btn-secondary" onClick={onBack}>← Back to Results</button>
    </div>
  );
}

// ── HELPERS ────────────────────────────────────────────────────────────────
function approvalColor(val) {
  if (val >= 60) return '#22c55e';
  if (val >= 50) return '#84cc16';
  if (val >= 40) return '#f59e0b';
  return '#ef4444';
}

function statColor(val) {
  if (val >= 70) return '#22c55e';
  if (val >= 55) return '#84cc16';
  if (val >= 40) return '#f59e0b';
  return '#ef4444';
}

function letterColor(letter) {
  if (!letter) return '#9ca3af';
  if (letter.startsWith('A')) return '#22c55e';
  if (letter.startsWith('B')) return '#84cc16';
  if (letter.startsWith('C')) return '#f59e0b';
  return '#ef4444';
}

function historicalVerdict(score, reelected) {
  if (score >= 85) return "Future generations will study your presidency as a model of effective, compassionate leadership. You tackled the hardest problems and delivered results for all Americans.";
  if (score >= 75) return "You served with distinction. Your presidency will be remembered fondly — not perfect, but consistently thoughtful and effective. Most Americans were better off under your leadership.";
  if (score >= 65) return "A mixed legacy. You had real accomplishments but also notable failures. Historians will debate your presidency for decades, finding both inspiration and cautionary tales.";
  if (score >= 55) return "Your presidency fell short of its promise. Good intentions met poor execution and missed opportunities. A forgettable tenure.";
  return "Historians will not be kind. Your decisions consistently prioritized short-term politics over the long-term good of the nation.";
}

const STAT_NAMES = {
  economy: 'Economy',
  education: 'Education',
  healthcare: 'Healthcare',
  environment: 'Environment',
  security: 'Nat. Security',
  equity: 'Social Equity',
  debt: 'Fiscal Health',
  lowerApproval: 'Working Class',
  middleApproval: 'Middle Class',
  upperApproval: 'Upper Class',
  eliteApproval: 'Elite',
};
