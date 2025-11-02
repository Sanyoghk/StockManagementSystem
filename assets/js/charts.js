/**
 * Stock Management System - Charts Module
 * Uses Chart.js for data visualization
 */

// Initialize charts when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize charts if they exist on the page
    if (document.getElementById('market-overview-chart')) {
        initMarketOverviewChart();
    }
    
    if (document.getElementById('portfolio-performance-chart')) {
        initPortfolioPerformanceChart();
    }
    
    if (document.getElementById('stock-comparison-chart')) {
        initStockComparisonChart();
    }
    
    if (document.getElementById('sector-distribution-chart')) {
        initSectorDistributionChart();
    }
    
    if (document.getElementById('yearly-performance-chart')) {
        initYearlyPerformanceChart();
    }
    
    // Tracking page charts
    if (document.getElementById('market-trends-chart')) {
        initMarketTrendsChart();
    }
    
    if (document.getElementById('sector-performance-chart')) {
        initSectorPerformanceChart();
    }
});

// Market Overview Line Chart
function initMarketOverviewChart() {
    const ctx = document.getElementById('market-overview-chart').getContext('2d');
    
    // Generate random data for demo
    const marketData = window.StockUtils.generateRandomStockData(90); // 3 months of data
    
    const labels = marketData.map(item => item.date);
    const prices = marketData.map(item => item.price);
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Market Index',
                data: prices,
                backgroundColor: 'rgba(52, 152, 219, 0.1)',
                borderColor: 'rgba(52, 152, 219, 1)',
                borderWidth: 2,
                pointBackgroundColor: 'rgba(52, 152, 219, 1)',
                pointBorderColor: '#fff',
                pointRadius: 0,
                pointHoverRadius: 5,
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    callbacks: {
                        label: function(context) {
                            return `Price: ${window.StockUtils.formatCurrency(context.raw)}`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        maxTicksLimit: 10
                    }
                },
                y: {
                    grid: {
                        borderDash: [5, 5]
                    },
                    ticks: {
                        callback: function(value) {
                            return window.StockUtils.formatCurrency(value);
                        }
                    }
                }
            }
        }
    });
}

// Portfolio Performance Chart
function initPortfolioPerformanceChart() {
    const ctx = document.getElementById('portfolio-performance-chart').getContext('2d');
    
    // Generate random data for demo
    const portfolioData = window.StockUtils.generateRandomStockData(180); // 6 months of data
    const benchmarkData = window.StockUtils.generateRandomStockData(180); // 6 months of data
    
    const labels = portfolioData.map(item => item.date);
    const portfolioPrices = portfolioData.map(item => item.price);
    const benchmarkPrices = benchmarkData.map(item => item.price);
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Your Portfolio',
                    data: portfolioPrices,
                    backgroundColor: 'rgba(26, 188, 156, 0.1)',
                    borderColor: 'rgba(26, 188, 156, 1)',
                    borderWidth: 2,
                    pointRadius: 0,
                    pointHoverRadius: 5,
                    tension: 0.4,
                    fill: true
                },
                {
                    label: 'S&P 500',
                    data: benchmarkPrices,
                    backgroundColor: 'rgba(231, 76, 60, 0.1)',
                    borderColor: 'rgba(231, 76, 60, 1)',
                    borderWidth: 2,
                    pointRadius: 0,
                    pointHoverRadius: 5,
                    tension: 0.4,
                    fill: true
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    callbacks: {
                        label: function(context) {
                            return `${context.dataset.label}: ${window.StockUtils.formatCurrency(context.raw)}`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        maxTicksLimit: 12
                    }
                },
                y: {
                    grid: {
                        borderDash: [5, 5]
                    },
                    ticks: {
                        callback: function(value) {
                            return window.StockUtils.formatCurrency(value);
                        }
                    }
                }
            }
        }
    });
}

// Stock Comparison Chart
function initStockComparisonChart() {
    const ctx = document.getElementById('stock-comparison-chart').getContext('2d');
    
    const stocksData = [
        {
            name: 'AAPL',
            data: window.StockUtils.generateRandomStockData(30),
            color: 'rgba(52, 152, 219, 1)'
        },
        {
            name: 'MSFT',
            data: window.StockUtils.generateRandomStockData(30),
            color: 'rgba(46, 204, 113, 1)'
        },
        {
            name: 'AMZN',
            data: window.StockUtils.generateRandomStockData(30),
            color: 'rgba(155, 89, 182, 1)'
        },
        {
            name: 'GOOGL',
            data: window.StockUtils.generateRandomStockData(30),
            color: 'rgba(230, 126, 34, 1)'
        }
    ];
    
    const labels = stocksData[0].data.map(item => item.date);
    
    const datasets = stocksData.map(stock => {
        return {
            label: stock.name,
            data: stock.data.map(item => item.price),
            borderColor: stock.color,
            backgroundColor: stock.color,
            borderWidth: 2,
            pointRadius: 0,
            pointHoverRadius: 5,
            tension: 0.4,
            fill: false
        };
    });
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: datasets
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    callbacks: {
                        label: function(context) {
                            return `${context.dataset.label}: ${window.StockUtils.formatCurrency(context.raw)}`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        maxTicksLimit: 10
                    }
                },
                y: {
                    grid: {
                        borderDash: [5, 5]
                    },
                    ticks: {
                        callback: function(value) {
                            return window.StockUtils.formatCurrency(value);
                        }
                    }
                }
            }
        }
    });
}

// Sector Distribution Pie Chart
function initSectorDistributionChart() {
    const ctx = document.getElementById('sector-distribution-chart').getContext('2d');
    
    // Sample sector distribution data
    const sectorData = [
        { sector: 'Technology', percentage: 35 },
        { sector: 'Healthcare', percentage: 20 },
        { sector: 'Finance', percentage: 15 },
        { sector: 'Consumer Goods', percentage: 12 },
        { sector: 'Energy', percentage: 8 },
        { sector: 'Others', percentage: 10 }
    ];
    
    const labels = sectorData.map(item => item.sector);
    const data = sectorData.map(item => item.percentage);
    const backgroundColors = [
        'rgba(52, 152, 219, 0.8)',
        'rgba(46, 204, 113, 0.8)',
        'rgba(155, 89, 182, 0.8)',
        'rgba(230, 126, 34, 0.8)',
        'rgba(241, 196, 15, 0.8)',
        'rgba(149, 165, 166, 0.8)'
    ];
    
    new Chart(ctx, {
        type: 'pie',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: backgroundColors,
                borderColor: '#fff',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'right',
                    labels: {
                        boxWidth: 15,
                        padding: 15
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `${context.label}: ${context.raw}%`;
                        }
                    }
                }
            }
        }
    });
}

// Yearly Performance Bar Chart
function initYearlyPerformanceChart() {
    const ctx = document.getElementById('yearly-performance-chart').getContext('2d');
    
    // Sample yearly performance data
    const yearlyData = [
        { year: '2018', return: 12.5 },
        { year: '2019', return: 18.2 },
        { year: '2020', return: -5.8 },
        { year: '2021', return: 22.7 },
        { year: '2022', return: -2.3 },
        { year: '2023', return: 15.1 },
        { year: '2024', return: 8.4 }
    ];
    
    const labels = yearlyData.map(item => item.year);
    const data = yearlyData.map(item => item.return);
    const backgroundColors = data.map(value => 
        value >= 0 ? 'rgba(46, 204, 113, 0.8)' : 'rgba(231, 76, 60, 0.8)'
    );
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Annual Return',
                data: data,
                backgroundColor: backgroundColors,
                borderColor: backgroundColors,
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `Return: ${context.raw}%`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false
                    }
                },
                y: {
                    grid: {
                        borderDash: [5, 5]
                    },
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                }
            }
        }
    });
}

// Market Trends Chart for Tracking Page
function initMarketTrendsChart() {
    const ctx = document.getElementById('market-trends-chart').getContext('2d');
    
    // Sample market trends data (intraday)
    const timeLabels = ['9:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00'];
    
    // Sample data for different indices
    const sp500Data = [4150, 4155, 4160, 4158, 4165, 4170, 4168, 4172, 4175, 4180, 4178, 4182, 4184, 4185];
    const nasdaqData = [14000, 14020, 14035, 14025, 14040, 14055, 14050, 14065, 14075, 14085, 14080, 14090, 14095, 14102];
    const dowJonesData = [34150, 34170, 34190, 34180, 34200, 34210, 34205, 34220, 34230, 34245, 34240, 34250, 34255, 34258];
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: timeLabels,
            datasets: [{
                label: 'S&P 500',
                data: sp500Data,
                borderColor: '#2563eb',
                backgroundColor: 'rgba(37, 99, 235, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4
            },
            {
                label: 'NASDAQ',
                data: nasdaqData,
                borderColor: '#10b981',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4
            },
            {
                label: 'Dow Jones',
                data: dowJonesData,
                borderColor: '#8b5cf6',
                backgroundColor: 'rgba(139, 92, 246, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                }
            },
            scales: {
                y: {
                    beginAtZero: false
                }
            }
        }
    });
}

// Sector Performance Chart for Tracking Page
function initSectorPerformanceChart() {
    const ctx = document.getElementById('sector-performance-chart').getContext('2d');
    
    // Sample sector performance data
    const sectorLabels = ['Technology', 'Healthcare', 'Consumer Cyclical', 'Financial Services', 'Communication', 'Industrials', 'Energy'];
    const sectorPerformance = [2.8, 1.5, 1.2, 0.8, 0.5, -0.3, -1.2];
    
    // Determine colors based on performance (positive or negative)
    const backgroundColors = sectorPerformance.map(value => 
        value >= 0 ? 'rgba(16, 185, 129, 0.7)' : 'rgba(239, 68, 68, 0.7)'
    );
    
    const borderColors = sectorPerformance.map(value => 
        value >= 0 ? 'rgba(16, 185, 129, 1)' : 'rgba(239, 68, 68, 1)'
    );
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: sectorLabels,
            datasets: [{
                label: 'Sector Performance (%)',
                data: sectorPerformance,
                backgroundColor: backgroundColors,
                borderColor: borderColors,
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            indexAxis: 'y',
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `Performance: ${context.raw}%`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false
                    }
                },
                y: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}
