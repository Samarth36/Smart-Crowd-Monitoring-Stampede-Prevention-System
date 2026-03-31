// Charts setup
const liveCtx = document.getElementById('liveChart').getContext('2d');
const historyCtx = document.getElementById('historyChart').getContext('2d');

new Chart(liveCtx, {
  type: 'line',
  data: {
    labels: ['10s', '20s', '30s', '40s', '50s', '60s'],
    datasets: [{
      label: 'Live Count',
      data: [20, 30, 45, 50, 40, 55],
      borderColor: '#10B981',
      backgroundColor: 'rgba(16,185,129,0.2)',
      fill: true,
      tension: 0.3,
      borderWidth: 3
    }]
  },
  options: {
    responsive: true,
    plugins: {
      tooltip: {
        bodyFont: { size: 20 },
        titleFont: { size: 22 }
      }
    },
    scales: {
      x: { ticks: { font: { size: 18 } } },
      y: { ticks: { font: { size: 18 } } }
    }
  }
});

new Chart(historyCtx, {
  type: 'bar',
  data: {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{
      label: 'Footfall',
      data: [120, 180, 160, 190, 200, 250, 300],
      backgroundColor: 'rgba(59,130,246,0.7)',
      borderRadius: 10
    }]
  },
  options: {
    responsive: true,
    plugins: {
      tooltip: {
        bodyFont: { size: 20 },
        titleFont: { size: 22 }
      }
    },
    scales: {
      x: { ticks: { font: { size: 18 } } },
      y: { ticks: { font: { size: 18 } } }
    }
  }
});



