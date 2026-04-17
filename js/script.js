document.getElementById('loginForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const messageDiv = document.getElementById('message');

    try {
        const response = await fetch('api/login.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: `username=${encodeURIComponent(username)}&password=${encodeURIComponent(password)}`
        });

        const data = await response.text();
        if (data.includes('success')) {
            messageDiv.className = 'message success';
            messageDiv.textContent = '✓ Login successful! Redirecting...';
            setTimeout(() => window.location.href = 'dashboard.html', 1500);
        } else {
            messageDiv.className = 'message error';
            messageDiv.textContent = '✗ Invalid credentials';
        }
    } catch (error) {
        messageDiv.className = 'message error';
        messageDiv.textContent = '✗ Error: ' + error.message;
    }
});

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        sessionStorage.clear();
        window.location.href = 'index.html';
    }
}