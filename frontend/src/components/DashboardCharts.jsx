import React from 'react';
import { Bar, Doughnut } from 'react-chartjs-2';
import { useTheme } from '../context/ThemeContext';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';

// Register necessary ChartJS elements
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

const DashboardCharts = ({ data = [] }) => {
  const { theme } = useTheme();
  
  const isDark = theme === 'dark';
  const textColor = isDark ? '#94a3b8' : '#475569';
  const gridColor = isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)';

  // Prepare chart datasets
  const labels = data.map((item) => item.name);
  const studentCounts = data.map((item) => item.students);

  // Premium colors
  const backgroundColors = [
    'rgba(99, 102, 241, 0.75)',  // Indigo
    'rgba(6, 182, 212, 0.75)',   // Cyan
    'rgba(168, 85, 247, 0.75)',  // Purple
    'rgba(16, 185, 129, 0.75)',  // Emerald
    'rgba(245, 158, 11, 0.75)',  // Amber
    'rgba(239, 68, 68, 0.75)',   // Rose
  ];

  const borderColors = [
    'rgb(99, 102, 241)',
    'rgb(6, 182, 212)',
    'rgb(168, 85, 247)',
    'rgb(16, 185, 129)',
    'rgb(245, 158, 11)',
    'rgb(239, 68, 68)',
  ];

  const barData = {
    labels,
    datasets: [
      {
        label: 'Number of Students',
        data: studentCounts,
        backgroundColor: backgroundColors.slice(0, data.length || 1),
        borderColor: borderColors.slice(0, data.length || 1),
        borderWidth: 1.5,
        borderRadius: 8,
      },
    ],
  };

  const doughnutData = {
    labels,
    datasets: [
      {
        data: studentCounts,
        backgroundColor: backgroundColors.slice(0, data.length || 1),
        borderColor: isDark ? '#0f172a' : '#ffffff',
        borderWidth: 2,
      },
    ],
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: isDark ? '#1e293b' : '#ffffff',
        titleColor: isDark ? '#ffffff' : '#0f172a',
        bodyColor: isDark ? '#f8fafc' : '#475569',
        borderColor: gridColor,
        borderWidth: 1,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: textColor,
          font: {
            family: 'Inter',
          },
        },
      },
      y: {
        grid: {
          color: gridColor,
        },
        ticks: {
          color: textColor,
          stepSize: 1,
          font: {
            family: 'Inter',
          },
        },
      },
    },
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right',
        labels: {
          color: textColor,
          font: {
            family: 'Inter',
            size: 12,
          },
        },
      },
      tooltip: {
        backgroundColor: isDark ? '#1e293b' : '#ffffff',
        titleColor: isDark ? '#ffffff' : '#0f172a',
        bodyColor: isDark ? '#f8fafc' : '#475569',
        borderColor: gridColor,
        borderWidth: 1,
      },
    },
  };

  if (data.length === 0) {
    return (
      <div className="d-flex align-items-center justify-content-center text-muted" style={{ height: '250px' }}>
        No course data available to display charts.
      </div>
    );
  }

  return (
    <div className="row g-4">
      {/* Bar Chart */}
      <div className="col-12 col-lg-7">
        <div className="glass-panel p-4" style={{ border: '1px solid var(--glass-border)' }}>
          <h5 className="mb-4" style={{ color: 'var(--text-primary)' }}>Student Enrollment by Course</h5>
          <div style={{ height: '280px', position: 'relative' }}>
            <Bar data={barData} options={barOptions} />
          </div>
        </div>
      </div>

      {/* Doughnut Chart */}
      <div className="col-12 col-lg-5">
        <div className="glass-panel p-4" style={{ border: '1px solid var(--glass-border)' }}>
          <h5 className="mb-4" style={{ color: 'var(--text-primary)' }}>Enrollment Ratio</h5>
          <div style={{ height: '280px', position: 'relative' }}>
            <Doughnut data={doughnutData} options={doughnutOptions} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardCharts;
