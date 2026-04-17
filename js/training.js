let currentRole = null;
let completedModules = [];

function loadModule(role) {
    currentRole = role;
    document.querySelector('.role-selector').style.display = 'none';
    document.getElementById('trainingContent').style.display = 'block';
    document.getElementById('moduleName').textContent = role.charAt(0).toUpperCase() + role.slice(1) + ' Training';
}

function goBack() {
    document.querySelector('.role-selector').style.display = 'block';
    document.getElementById('trainingContent').style.display = 'none';
    document.getElementById('videoContent').style.display = 'none';
}

function startModule(moduleNum) {
    document.getElementById('videoContent').style.display = 'block';
    document.getElementById('videoTitle').textContent = `Module ${moduleNum}`;
    const moduleNames = [
        'System Navigation & Dashboard',
        'Data Entry & Forms',
        'Reports & Analytics',
        'Advanced Features'
    ];
    document.getElementById('videoTitle').textContent = moduleNames[moduleNum - 1];
}

function completeModule() {
    const moduleNum = document.querySelector('input[name="module"]:checked').value;
    if (!completedModules.includes(moduleNum)) {
        completedModules.push(moduleNum);
    }
    const progress = (completedModules.length / 4) * 100;
    document.getElementById('moduleProgress').style.width = progress + '%';
    document.getElementById('progressText').textContent = Math.round(progress) + '% Complete';
    alert('✓ Module completed!');
}