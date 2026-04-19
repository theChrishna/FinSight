import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
} from 'chart.js';
import { Radar, Bar } from 'react-chartjs-2';
import { BarChart4, Zap } from 'lucide-react';

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
);

// Boilerplate Chart.js Defaults for the design system
ChartJS.defaults.color = '#c6c6cd'; // --text-muted-dark
ChartJS.defaults.font.family = "'JetBrains Mono', monospace";

export default function CreditAnalysisPage() {
  
  const radarData = {
    labels: ['Character', 'Capacity', 'Capital', 'Collateral', 'Conditions'],
    datasets: [
      {
        label: 'Current Entity (Reliance)',
        data: [85, 92, 95, 78, 88],
        backgroundColor: 'rgba(173, 198, 255, 0.2)', // primary @ 20%
        borderColor: '#d8e2ff', // primary_fixed
        borderWidth: 1.5,
        pointBackgroundColor: '#adc6ff',
      },
    ],
  };

  const radarOptions = {
    scales: {
      r: {
        angleLines: { color: 'rgba(255,255,255,0.05)' },
        grid: { color: 'rgba(255,255,255,0.05)' },
        pointLabels: {
          font: { family: "'Inter', sans-serif" },
          color: '#dae2fd'
        },
        ticks: { display: false, min: 0, max: 100 }
      }
    },
    plugins: { legend: { display: false } }
  };

  const waterfallData = {
    labels: ['Base Score', 'Income Growth', 'EBITDA Margin', 'Debt/Equity', 'Macro Risk', 'Final Score'],
    datasets: [
      {
        data: [[0, 750], [750, 780], [780, 810], [810, 785], [785, 760], [0, 760]],
        backgroundColor: (context) => {
          const index = context.dataIndex;
          if (index === 0 || index === 5) return '#adc6ff'; // Base/Final in Primary
          const value = context.dataset.data[index];
          // Positive impact (Tertiary), Negative impact (Secondary Container)
          return value[1] >= value[0] ? '#4ae176' : '#ec6a06';
        },
        borderWidth: 0,
      }
    ]
  };

  const waterfallOptions = {
    indexAxis: 'y',
    scales: {
      x: { grid: { color: 'rgba(255,255,255,0.05)' } },
      y: { grid: { display: false }, ticks: { font: { family: "'Inter', sans-serif" } } }
    },
    plugins: { legend: { display: false }, tooltip: { filter: () => false } }
  };

  return (
    <section className="tab-content active animation-fadeIn">
      <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><BarChart4 size={28} color="var(--accent)"/> Algorithmic Scoring Output</h2>
      <p style={{ color: 'var(--text-muted-dark)', marginBottom: '2rem' }}>
        Credit parameters analyzed and projected against macroeconomic benchmarks.
      </p>
      
      <div className="card glass">
        <button id="run-scoring-btn" className="primary-btn" style={{ width: '100%', marginBottom: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
          <Zap size={18} /> Recalculate Appraisals
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'center' }}>
          <div>
            <h3 style={{ marginBottom: '1rem', color: 'var(--text-dark)' }}>The '5 C's' Distribution</h3>
            <div style={{ height: '300px' }}>
              <Radar data={radarData} options={radarOptions} />
            </div>
          </div>

          <div>
            <h3 style={{ marginBottom: '1rem', color: 'var(--text-dark)' }}>SHAP Impact Waterfall</h3>
            <div style={{ height: '300px' }}>
              <Bar data={waterfallData} options={waterfallOptions} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
