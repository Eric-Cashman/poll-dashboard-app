import { useState, useEffect, useRef } from "react";
import Chart from "chart.js/auto";

const FRAMEWORKS = [
  { name: "React", color: "#61DAFB", votes: 0 },
  { name: "Vue", color: "#42B883", votes: 0 },
  { name: "Angular", color: "#DD0031", votes: 0 },
  { name: "Svelte", color: "#FF3E00", votes: 0 },
  { name: "Next.js", color: "#000000", votes: 0 }
];

export default function PollDashboard() {
  const [votes, setVotes] = useState(
    FRAMEWORKS.reduce((acc, fw) => {
      acc[fw.name] = fw.votes;
      return acc;
    }, {})
  );

  const canvasRef = useRef(null);
  const chartInstanceRef = useRef(null);

  const totalVotes = Object.values(votes).reduce((a, b) => a + b, 0);

  const handleVote = (framework) => {
    setVotes(prev => ({
      ...prev,
      [framework]: prev[framework] + 1
    }));
  };

  const handleReset = () => {
    setVotes(
      FRAMEWORKS.reduce((acc, fw) => {
        acc[fw.name] = 0;
        return acc;
      }, {})
    );
  };

  useEffect(() => {
    const labels = FRAMEWORKS.map(fw => fw.name);
    const data = FRAMEWORKS.map(fw => votes[fw.name]);
    const colors = FRAMEWORKS.map(fw => fw.color);

    if (!chartInstanceRef.current) {
      chartInstanceRef.current = new Chart(canvasRef.current, {
        type: "bar",
        data: {
          labels: labels,
          datasets: [
            {
              label: "Votes",
              data: data,
              backgroundColor: colors.map(c => c + "CC"),
              borderColor: colors,
              borderWidth: 2,
              borderRadius: 8,
              borderSkipped: false
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: false
            },
            title: {
              display: true,
              text: "Favorite JavaScript Framework Poll",
              font: { size: 16, weight: "500" },
              padding: { bottom: 20 }
            }
          },
          scales: {
            y: {
              beginAtZero: true,
              ticks: {
                stepSize: 1
              },
              grid: {
                color: "rgba(0,0,0,0.05)"
              }
            },
            x: {
              grid: {
                display: false
              }
            }
          },
          animation: {
            duration: 300
          }
        }
      });
    } else {
      chartInstanceRef.current.data.datasets[0].data = data;
      chartInstanceRef.current.update();
    }
    
    return () => {
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
        chartInstanceRef.current = null;
      }
    };
  }, [votes]);

  const getLeader = () => {
    const maxVotes = Math.max(...Object.values(votes));
    if (maxVotes === 0) return null;
    return Object.keys(votes).find(key => votes[key] === maxVotes);
  };

  const leader = getLeader();

  return (
    <div className="dashboard-container">
      <h1>JavaScript Framework Poll</h1>
      <p className="dashboard-subtitle">
        Vote for your favorite JavaScript framework!
      </p>

      {leader && (
        <div className="leader-banner">
          🏆 Current Leader: <strong>{leader}</strong> with{" "}
          <strong>{votes[leader]}</strong> votes
        </div>
      )}

      <div className="dashboard-grid">
        <div className="chart-section">
          <div className="chart-wrapper">
            <canvas ref={canvasRef} />
          </div>
          <p className="total-votes">Total votes cast: {totalVotes}</p>
        </div>

        <div className="vote-section">
          <h2>Cast Your Vote</h2>
          <div className="vote-buttons">
            {FRAMEWORKS.map(fw => (
              <button
                key={fw.name}
                className="vote-btn"
                style={{
                  borderColor: fw.color,
                  color: fw.color
                }}
                onClick={() => handleVote(fw.name)}
              >
                <span className="vote-btn-name">{fw.name}</span>
                <span
                  className="vote-btn-count"
                  style={{ background: fw.color }}
                >
                  {votes[fw.name]}
                </span>
              </button>
            ))}
          </div>

          <button className="reset-btn" onClick={handleReset}>
            Reset All Votes
          </button>
        </div>
      </div>

      <div className="explanation-section">
        <h2>How useEffect Bridges React and Chart.js</h2>
        <div className="explanation-grid">
          <div className="explanation-card">
            <h3>Mount</h3>
            <p>
              On first render useEffect creates a new Chart instance
              and saves it to a ref so it persists between renders
            </p>
          </div>
          <div className="explanation-card">
            <h3>Update</h3>
            <p>
              When votes state changes useEffect detects the existing
              chart instance and mutates its data then calls update()
            </p>
          </div>
          <div className="explanation-card">
            <h3>Cleanup</h3>
            <p>
              On unmount destroy() is called to remove all Chart.js
              event listeners and free the canvas context
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}