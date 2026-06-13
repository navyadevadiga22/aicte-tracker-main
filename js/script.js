const token = localStorage.getItem('token');
const user = JSON.parse(localStorage.getItem('user'));

if (!token || !user) {
    window.location.href = 'login.html';
}

const API = 'http://localhost:4000';

const authHeaders = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
};

let allActivities = [];
let registeredActivityIds = [];

async function loadActivities() {
    document.getElementById('spinner').style.display = 'flex';
    try {
        const [actRes, catRes, partRes] = await Promise.all([
            fetch(`${API}/api/activities`, { headers: authHeaders }),
            fetch(`${API}/api/categories`, { headers: authHeaders }),
            fetch(`${API}/api/participations`, { headers: authHeaders })
        ]);

        allActivities = await actRes.json();
        const categories = await catRes.json();
        const allParticipations = await partRes.json();

        registeredActivityIds = allParticipations
            .filter(p => p.student_id === user.id)
            .map(p => p.activity_id);

        const filter = document.getElementById('categoryFilter');
        filter.innerHTML = '<option value="">All Categories</option>';
        categories.forEach(cat => {
            filter.innerHTML += `<option value="${cat.category_name}">${cat.category_name}</option>`;
        });

        renderActivities(allActivities);
        document.getElementById('spinner').style.display = 'none';

    } catch (err) {
        console.error('Failed to load activities:', err);
        document.getElementById('spinner').style.display = 'none';
    }
}

function renderActivities(activities) {
    const grid = document.querySelector('.activities-grid');
    grid.innerHTML = '';

    if (activities.length === 0) {
        grid.innerHTML = '<p>No activities found.</p>';
        return;
    }

    activities.forEach(activity => {
        const categoryName = activity.ActivityCategory?.category_name ?? 'General';
        const date = activity.activity_date
            ? new Date(activity.activity_date).toLocaleDateString('en-IN')
            : 'TBD';

        const isRegistered = registeredActivityIds.includes(activity.id);

        const buttonHtml = isRegistered
            ? `<button disabled style="background:#999; cursor:not-allowed;">✅ Registered</button>`
            : `<button onclick="registerActivity(${activity.id})">Register</button>`;

      // Calculate deadline countdown
const deadline = activity.registration_deadline
    ? new Date(activity.registration_deadline)
    : new Date(activity.end_date);

const today = new Date();
const daysLeft = Math.ceil((deadline - today) / (1000 * 60 * 60 * 24));

let countdownHtml = '';
if (daysLeft < 0) {
    countdownHtml = `<p class="deadline expired">⛔ Registration Closed</p>`;
} else if (daysLeft === 0) {
    countdownHtml = `<p class="deadline urgent">🔴 Last day to register!</p>`;
} else if (daysLeft <= 3) {
    countdownHtml = `<p class="deadline urgent">🔴 ${daysLeft} day${daysLeft > 1 ? 's' : ''} left to register!</p>`;
} else if (daysLeft <= 7) {
    countdownHtml = `<p class="deadline warning">🟡 ${daysLeft} days left to register</p>`;
} else {
    countdownHtml = `<p class="deadline safe">🟢 ${daysLeft} days left to register</p>`;
}

grid.innerHTML += `
    <div class="activity-card" data-category="${categoryName}">
        <h3>${activity.activity_name}</h3>
        <span class="category">${categoryName}</span>
        <p>Points: ${activity.points}</p>
        <p>Date: ${date}</p>
        ${countdownHtml}
        ${buttonHtml}
    </div>
`;
    });
}

async function registerActivity(activityId) {
    try {
        const res = await fetch(`${API}/api/participations`, {
            method: 'POST',
            headers: authHeaders,
            body: JSON.stringify({
                student_id: user.id,
                activity_id: activityId,
                participation_date: new Date().toISOString()
            })
        });

        const data = await res.json();

        if (!res.ok) {
            alert(data.message || 'Registration failed');
            return;
        }

        registeredActivityIds.push(activityId);

        const toast = document.getElementById('toast');
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3000);

        const buttons = document.querySelectorAll(`button[onclick="registerActivity(${activityId})"]`);
        buttons.forEach(btn => {
            btn.textContent = '✅ Registered';
            btn.disabled = true;
            btn.style.background = '#999';
            btn.style.cursor = 'not-allowed';
            btn.removeAttribute('onclick');
        });

    } catch (err) {
        alert('Could not connect to server.');
    }
}

document.getElementById('searchInput').addEventListener('input', applyFilters);
document.getElementById('categoryFilter').addEventListener('change', applyFilters);

function applyFilters() {
    const search = document.getElementById('searchInput').value.toLowerCase();
    const category = document.getElementById('categoryFilter').value;

    const filtered = allActivities.filter(a => {
        const name = a.activity_name.toLowerCase();
        const cat = a.ActivityCategory?.category_name ?? '';
        const matchSearch = name.includes(search);
        const matchCategory = category === 'All Categories' || category === '' || cat === category;
        return matchSearch && matchCategory;
    });

    renderActivities(filtered);
}

loadActivities();