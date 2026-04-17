async function loadDashboard() {
    try {
        const response = await fetch('api/dashboard.php');
        const data = await response.json();
        
        document.getElementById('activeUsers').textContent = data.activeUsers || 0;
        document.getElementById('adoptionRate').textContent = (data.adoptionRate || 0) + '%';
        document.getElementById('trainingCompletion').textContent = (data.trainingCompletion || 0) + '%';
        document.getElementById('avgScore').textContent = (data.avgScore || 0) + '/100';
        
        createCharts(data);
        loadActivityLog(data.activities || []);
    } catch (error) {
        console.error('Error loading dashboard:', error);
    }
}

function createCharts(data) {
    // Login Chart
    const loginCtx = document.getElementById('loginChart').getContext('2d');
    new Chart(loginCtx, {
        type: 'line',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Daily Logins',
                data: [45, 52, 48, 61, 55, 40, 30],
                borderColor: '#667eea',
                backgroundColor: 'rgba(102, 126, 234, 0.1)',
                tension: 0.4,
                fill: true
            }]
        },
        options: { responsive: true, maintainAspectRatio: true }
    });

    // Module Chart
    const moduleCtx = document.getElementById('moduleChart').getContext('2d');
    new Chart(moduleCtx, {
        type: 'bar',
        data: {
            labels: ['Finance', 'Warehouse', 'HR', 'Sales'],
            datasets: [{
                label: 'Module Usage',
                data: [120, 95, 110, 85],
                backgroundColor: ['#667eea', '#764ba2', '#f093fb', '#4facfe']
            }]
        },
        options: { responsive: true, indexAxis: 'y' }
    });

    // Department Chart
    const deptCtx = document.getElementById('departmentChart').getContext('2d');
    new Chart(deptCtx, {
        type: 'doughnut',
        data: {
            labels: ['Finance (95%)', 'Warehouse (87%)', 'HR (92%)', 'Sales (78%)'],
            datasets: [{
                data: [95, 87, 92, 78],
                backgroundColor: ['#667eea', '#764ba2', '#f093fb', '#4facfe']
            }]
        },
        options: { responsive: true }
    });

    // Progress Chart
    const progCtx = document.getElementById('progressChart').getContext('2d');
    new Chart(progCtx, {
        type: 'bar',
        data: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
            datasets: [{
                label: 'Training Completion %',
                data: [25, 45, 65, 82],
                backgroundColor: '#667eea'
            }]
        },
        options: { responsive: true }
    });
}

function loadActivityLog(activities) {
    const tbody = document.getElementById('activityTable');
    const mockActivities = [
        { user: 'John Doe', lastLogin: '2 hours ago', completed: 3, score: 85, status: 'Active' },
        { user: 'Jane Smith', lastLogin: '30 min ago', completed: 4, score: 92, status: 'Active' },
        { user: 'Mike Johnson', lastLogin: '4 hours ago', completed: 2, score: 78, status: 'Inactive' },
        { user: 'Sarah Williams', lastLogin: '1 hour ago', completed: 3, score: 88, status: 'Active' }
    ];

    tbody.innerHTML = mockActivities.map(a => `
        <tr>
            <td>${a.user}</td>
            <td>${a.lastLogin}</td>
            <td>${a.completed}</td>
            <td>${a.score}</td>
            <td><span style="color: ${a.status === 'Active' ? '#4CAF50' : '#f44336'}">${a.status}</span></td>
        </tr>
    `).join('');
}

loadDashboard();
setInterval(loadDashboard, 30000);