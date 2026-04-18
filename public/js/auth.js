// This runs as soon as the Login button is clicked
document.getElementById('loginForm')?.addEventListener('submit', async (e) => {
    e.preventDefault(); 

    const studentId = document.getElementById('studentId').value;
    const password = document.getElementById('password').value;
    const loginBtn = document.querySelector('.login-btn');

    loginBtn.innerText = "Checking...";
    loginBtn.style.opacity = "0.7";

    try {
        const response = await fetch('/api/login', {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ studentId, password })
        });

        // 1. GATEKEEPER: Check if user is verified (403 Forbidden)
        // This matches the 'is_verified = false' logic in your profiles table
        if (response.status === 403) {
            console.log("⚠️ Account pending verification.");
            window.location.href = 'pending.html'; // This is your waiting room
            return;
        }

        const result = await response.json();

        if (response.ok) {
            console.log("✅ Login Success:", result.user);
            
            // Store user data (Full Name, Student ID) from your profiles table
            localStorage.setItem('currentUser', JSON.stringify(result.user));
            
            // 2. Redirect based on the 'user_type' from your schema
            if (result.user.user_type === 'Admin') {
                window.location.href = 'admin-dashboard.html';
            } else {
                window.location.href = 'user-portal.html';
            }
        } else {
            alert("Error: " + result.message);
            loginBtn.innerText = "Login";
            loginBtn.style.opacity = "1";
        }

    } catch (error) {
        console.error("Network Error:", error);
        alert("Server is not responding. Check your connection!");
        loginBtn.innerText = "Login";
        loginBtn.style.opacity = "1";
    }
});