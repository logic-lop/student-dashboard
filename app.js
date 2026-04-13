const initDashboard = async () => {
    try {
        // Initialize Lucide Icons
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }

        // Initialize Mermaid
        if (typeof mermaid !== 'undefined') {
            mermaid.initialize({
                startOnLoad: true,
                theme: 'base',
                themeVariables: {
                    darkMode: true,
                    background: '#1a1d27',
                    primaryColor: '#00d4aa',
                    edgeLabelBackground: '#1a1d27',
                    tertiaryColor: '#1a1d27',
                    lineColor: '#8e92a4',
                    fontFamily: 'Inter, sans-serif'
                }
            });
            await mermaid.run({
                querySelector: '.mermaid'
            }).catch(e => console.warn('Mermaid rendering warning:', e));
        }

        // --- Data Definitions (Updated with Actual Performance Stats) ---
        const modelData = {
            'Stacking Optimized': { acc: 91.1, prec: 0.942, rec: 0.925, f1: 0.933, roc: 0.969 },
            'LightGBM': { acc: 89.9, prec: 0.959, rec: 0.887, f1: 0.922, roc: 0.963 },
            'XGBoost': { acc: 89.9, prec: 0.979, rec: 0.868, f1: 0.920, roc: 0.948 },
            'XGBoost Optimized': { acc: 89.9, prec: 0.959, rec: 0.887, f1: 0.922, roc: 0.948 },
            'Stacking (Improved)': { acc: 88.6, prec: 0.978, rec: 0.849, f1: 0.909, roc: 0.969 },
            'GradientBoosting': { acc: 88.6, prec: 0.940, rec: 0.887, f1: 0.913, roc: 0.942 },
            'DecisionTree': { acc: 88.6, prec: 1.000, rec: 0.830, f1: 0.907, roc: 0.939 },
            'Logistic': { acc: 88.6, prec: 0.958, rec: 0.868, f1: 0.911, roc: 0.944 },
            'RandomForest': { acc: 87.3, prec: 0.957, rec: 0.849, f1: 0.900, roc: 0.950 },
            'ExtraTrees': { acc: 84.8, prec: 0.902, rec: 0.868, f1: 0.885, roc: 0.941 },
            'SVC': { acc: 83.5, prec: 0.885, rec: 0.868, f1: 0.876, roc: 0.910 },
            'KNN': { acc: 77.2, prec: 0.769, rec: 0.943, f1: 0.847, roc: 0.809 }
        };

        const models = Object.keys(modelData);
        const accuracies = models.map(m => modelData[m].acc);

        // Sorting models by accuracy for the comparison chart
        const sortedModels = [...models].sort((a, b) => modelData[a].acc - modelData[b].acc);
        const sortedAccuracies = sortedModels.map(m => modelData[m].acc);

        // --- Update UI KPI Elements ---
        const topAccKpi = document.getElementById('top-accuracy-kpi');
        const topRocKpi = document.getElementById('top-roc-kpi');
        if (topAccKpi) topAccKpi.textContent = '91.1%';
        if (topRocKpi) topRocKpi.textContent = '0.969';

        // Populate Model Lists with all 12 models
        const populateModelList = () => {
            const baselineList = document.getElementById('baseline-list');
            const ensembleList = document.getElementById('ensemble-list');
            const metaList = document.getElementById('meta-list');

            if (!baselineList || !ensembleList || !metaList) return;

            baselineList.innerHTML = `
                <li style="margin-bottom: 6px;"><strong>Logistic (${modelData['Logistic'].acc}%):</strong> Global baseline baseline model.</li>
                <li style="margin-bottom: 6px;"><strong>SVC (${modelData['SVC'].acc}%):</strong> High-dimensional boundary classifier.</li>
                <li style="margin-bottom: 6px;"><strong>KNN (${modelData['KNN'].acc}%):</strong> Instance-based statistical neighbors.</li>
            `;

            ensembleList.innerHTML = `
                <li style="margin-bottom: 6px;"><strong>LightGBM (${modelData['LightGBM'].acc}%):</strong> Leaf-wise gradient growth.</li>
                <li style="margin-bottom: 6px;"><strong>XGBoost (${modelData['XGBoost'].acc}%):</strong> Extreme gradient implementation.</li>
                <li style="margin-bottom: 6px;"><strong>Gradient Boosting (${modelData['GradientBoosting'].acc}%):</strong> Sequential error correction.</li>
                <li style="margin-bottom: 6px;"><strong>Random Forest (${modelData['RandomForest'].acc}%):</strong> Bagged parallel decision units.</li>
                <li style="margin-bottom: 6px;"><strong>Extra Trees (${modelData['ExtraTrees'].acc}%):</strong> Randomized split node thresholds.</li>
                <li style="margin-bottom: 6px;"><strong>Decision Tree (${modelData['DecisionTree'].acc}%):</strong> Single greedy split logic.</li>
            `;

            metaList.innerHTML = `
                <li style="margin-bottom: 8px;"><strong>Stacking Optimized (${modelData['Stacking Optimized'].acc}%):</strong> Recursive out-of-fold hyper-inference.</li>
                <li style="margin-bottom: 8px;"><strong>Stacking Improved (${modelData['Stacking (Improved)'].acc}%):</strong> Probabilistic consensus meta-layer.</li>
                <li style="margin-bottom: 8px;"><strong>XGBoost Optimized (${modelData['XGBoost Optimized'].acc}%):</strong> Tuned hyperspace Extreme Boosting.</li>
            `;
        };
        populateModelList();

        // Chart.js Global Settings
        if (typeof Chart !== 'undefined') {
            Chart.defaults.color = '#8e92a4';
            Chart.defaults.font.family = 'Inter, sans-serif';

            const teal = '#00d4aa';
            const orange = '#ff6b35';
            const gridColor = 'rgba(142, 146, 164, 0.1)';

            // --- Section 2: Model Comparison Bar Chart (Sorted) ---
            const modelComparisonCtx = document.getElementById('modelComparisonChart');
            if (modelComparisonCtx) {
                new Chart(modelComparisonCtx.getContext('2d'), {
                    type: 'bar',
                    data: {
                        labels: sortedModels,
                        datasets: [{
                            label: 'Test Accuracy (%)',
                            data: sortedAccuracies,
                            backgroundColor: sortedModels.map(m => m.includes('Stacking') ? orange : teal),
                            borderRadius: 4,
                            barPercentage: 0.7,
                        }]
                    },
                    options: {
                        indexAxis: 'y',
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            legend: { display: false },
                            tooltip: {
                                backgroundColor: 'rgba(26, 29, 39, 0.9)',
                                titleColor: '#fff',
                                bodyColor: '#fff',
                                borderColor: 'rgba(255,255,255,0.1)',
                                borderWidth: 1,
                                padding: 12,
                                displayColors: false,
                                callbacks: {
                                    label: (context) => `${context.raw}%`
                                }
                            }
                        },
                        scales: {
                            x: { grid: { color: gridColor }, min: 75, max: 95, ticks: { callback: v => v + '%' } },
                            y: { grid: { display: false } }
                        }
                    }
                });
            }

            // --- Section 4: Metrics Breakdown (Top Performers) ---
            const metricsCtx = document.getElementById('metricsBreakdownChart');
            if (metricsCtx) {
                const labels = ['Accuracy', 'Precision', 'Recall', 'F1', 'ROC-AUC'];
                new Chart(metricsCtx.getContext('2d'), {
                    type: 'bar',
                    data: {
                        labels: labels,
                        datasets: [
                            {
                                label: 'Stacking Optimized',
                                data: [0.911, 0.942, 0.925, 0.933, 0.969],
                                backgroundColor: orange,
                                borderRadius: 4
                            },
                            {
                                label: 'LightGBM',
                                data: [0.899, 0.959, 0.887, 0.922, 0.963],
                                backgroundColor: teal,
                                borderRadius: 4
                            },
                            {
                                label: 'KNN (Baseline)',
                                data: [0.772, 0.769, 0.943, 0.847, 0.809],
                                backgroundColor: '#2a2e3d',
                                borderRadius: 4
                            }
                        ]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            legend: { position: 'top', labels: { color: '#8e92a4', usePointStyle: true, boxWidth: 8 } }
                        },
                        scales: {
                            y: { min: 0.70, max: 1.00, grid: { color: gridColor } },
                            x: { grid: { display: false } }
                        }
                    }
                });
            }

            // --- Section 6: Class Distribution ---
            const distributionCtx = document.getElementById('classDistributionChart');
            if (distributionCtx) {
                new Chart(distributionCtx.getContext('2d'), {
                    type: 'doughnut',
                    data: {
                        labels: ['Pass (G3 >= 10)', 'Fail (G3 < 10)'],
                        datasets: [{
                            data: [265, 130],
                            backgroundColor: [teal, orange],
                            borderWidth: 0,
                            hoverOffset: 4
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        cutout: '75%',
                        plugins: { legend: { display: false } }
                    }
                });
            }
        }
        
        // Setup Sidebar Navigation
        const navItems = document.querySelectorAll('.nav-item');
        const viewContents = document.querySelectorAll('.view-content');

        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                navItems.forEach(n => n.classList.remove('active'));
                item.classList.add('active');

                const targetId = item.getAttribute('data-target');
                if (targetId) {
                    viewContents.forEach(view => view.classList.remove('active'));
                    const targetView = document.getElementById(targetId);
                    if (targetView) targetView.classList.add('active');
                }
            });
        });

    } catch (error) {
        console.error("Dashboard initialization error:", error);
    }
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDashboard);
} else {
    initDashboard();
}
