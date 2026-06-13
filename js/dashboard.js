function launchConfetti() {
    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:99999;';
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const pieces = Array.from({length: 150}, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * -canvas.height,
        w: Math.random() * 10 + 5,
        h: Math.random() * 6 + 4,
        color: ['#f0c040','#5c6bc0','#43a047','#e53935','#00bcd4','#ff7043'][Math.floor(Math.random()*6)],
        rot: Math.random() * 360,
        vx: Math.random() * 4 - 2,
        vy: Math.random() * 4 + 2,
        vr: Math.random() * 6 - 3
    }));

    let frame;
    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        pieces.forEach(p => {
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot * Math.PI / 180);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.w/2, -p.h/2, p.w, p.h);
            ctx.restore();
            p.x += p.vx; p.y += p.vy; p.rot += p.vr;
        });
        if (pieces.some(p => p.y < canvas.height)) {
            frame = requestAnimationFrame(draw);
        } else {
            cancelAnimationFrame(frame);
            canvas.remove();
        }
    }
    draw();
    setTimeout(() => { cancelAnimationFrame(frame); canvas.remove(); }, 4000);
}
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

document.querySelector('.user-info p').textContent = `Welcome, ${user.s_name}`;

// ── Cert banner styles ────────────────────────────────────────────────────────
const certStyle = document.createElement('style');
certStyle.textContent = `
    .cert-banner {
        display: flex; align-items: center; justify-content: space-between;
        background: linear-gradient(135deg, #1a237e 0%, #283593 60%, #1565c0 100%);
        border-radius: 14px; padding: 20px 28px; margin-bottom: 24px;
        box-shadow: 0 4px 20px rgba(26,35,126,0.25); gap: 20px; flex-wrap: wrap;
        animation: certFadeIn 0.5s ease;
    }
    @keyframes certFadeIn { from { opacity:0; transform:translateY(-8px); } to { opacity:1; transform:translateY(0); } }
    .cert-banner-left { display:flex; align-items:center; gap:16px; }
    .cert-banner-icon { width:52px; height:52px; background:rgba(201,168,76,0.2);
        border-radius:12px; display:flex; align-items:center; justify-content:center;
        font-size:24px; flex-shrink:0; }
    .cert-banner-text h3 { color:#c9a84c; font-size:15px; font-weight:600; margin:0 0 4px; }
    .cert-banner-text p { color:rgba(255,255,255,0.8); font-size:12px; margin:0; }
    .cert-download-btn {
        background: linear-gradient(135deg, #c9a84c, #f0c040);
        color: #1a237e; border: none; padding: 11px 24px; border-radius: 10px;
        cursor: pointer; font-family: 'Poppins', sans-serif; font-size: 13px;
        font-weight: 700; display: flex; align-items: center; gap: 8px;
        white-space: nowrap; transition: transform 0.15s, box-shadow 0.15s;
        box-shadow: 0 3px 12px rgba(201,168,76,0.4);
    }
    .cert-download-btn:hover { transform: translateY(-2px); box-shadow: 0 6px 18px rgba(201,168,76,0.5); }
    .cert-download-btn:active { transform: translateY(0); }
`;
document.head.appendChild(certStyle);

// ── Inject cert banner into DOM ───────────────────────────────────────────────
function injectCertBanner(studentId) {
    if (document.getElementById('certBanner')) return;

    const banner = document.createElement('div');
    banner.id = 'certBanner';
    banner.className = 'cert-banner';
    banner.innerHTML = `
        <div class="cert-banner-left">
            <div class="cert-banner-icon">🏆</div>
            <div class="cert-banner-text">
                <h3>🎓 Completion Certificate Ready!</h3>
                <p>You've earned all 100 AICTE Activity Points. Download your official completion certificate.</p>
            </div>
        </div>
        <button class="cert-download-btn" id="certDownloadBtn" onclick="downloadCertificate(${studentId})">
            <i class="fa-solid fa-file-pdf"></i> Download Certificate
        </button>
    `;

    const mainContent = document.querySelector('.main-content') || document.querySelector('main');
    const topbar = mainContent?.querySelector('.topbar') || mainContent?.querySelector('header');
    if (topbar && topbar.nextSibling) {
        mainContent.insertBefore(banner, topbar.nextSibling);
    } else if (mainContent) {
        mainContent.prepend(banner);
    }
}

// ── Download certificate ──────────────────────────────────────────────────────
async function downloadCertificate(studentId) {
    const btn = document.getElementById('certDownloadBtn');
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Generating...';
    btn.disabled = true;

    try {
        const res = await fetch(`${API}/api/students/${studentId}/completion-certificate`, {
            headers: authHeaders
        });

        if (!res.ok) {
            const data = await res.json();
            alert(data.message || 'Certificate not available yet.');
            btn.innerHTML = '<i class="fa-solid fa-file-pdf"></i> Download Certificate';
            btn.disabled = false;
            return;
        }

        const blob = await res.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `AICTE_Completion_Certificate.pdf`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.URL.revokeObjectURL(url);

        btn.innerHTML = '<i class="fa-solid fa-check"></i> Downloaded!';
        setTimeout(() => {
            btn.innerHTML = '<i class="fa-solid fa-file-pdf"></i> Download Certificate';
            btn.disabled = false;
        }, 3000);

    } catch (err) {
        console.error('Certificate download failed:', err);
        alert('Could not connect to server.');
        btn.innerHTML = '<i class="fa-solid fa-file-pdf"></i> Download Certificate';
        btn.disabled = false;
    }
}

window.downloadCertificate = downloadCertificate;

// ── Notifications ─────────────────────────────────────────────────────────────
async function checkNotifications() {
    try {
        const res = await fetch(`${API}/api/notifications`, { headers: authHeaders });
        const notifications = await res.json();
        const unread = notifications.filter(n => !n.is_read).length;
        const bellLink = document.querySelector('a[href="notifications.html"]');
        if (bellLink && unread > 0) {
            bellLink.innerHTML = `<i class="fa-solid fa-bell"></i> Notifications <span style="background:#f39c12; color:white; border-radius:50%; padding:2px 7px; font-size:11px; margin-left:6px;">${unread}</span>`;
        }
    } catch (err) {
        console.error('Failed to check notifications:', err);
    }
}

// ── Main dashboard load ───────────────────────────────────────────────────────
async function loadDashboard() {
    document.getElementById('spinner').style.display = 'flex';
    try {
        const studentRes = await fetch(`${API}/api/students/${user.id}/points`, {
            headers: authHeaders
        });
        const studentData = await studentRes.json();

        document.querySelectorAll('.card')[0].querySelector('p').textContent =
            studentData.total_points ?? 0;

        const partRes = await fetch(`${API}/api/participations`, { headers: authHeaders });
        const allParticipations = await partRes.json();
        const myParticipations = allParticipations.filter(p => p.student_id === user.id);

        const approved = myParticipations.filter(p => p.status === 'Approved').length;
        const pending = myParticipations.filter(p => p.status === 'Pending').length;

        document.querySelectorAll('.card')[2].querySelector('p').textContent = approved;
        document.querySelectorAll('.card')[3].querySelector('p').textContent = pending;

        const total = studentData.total_points ?? 0;
        const required = 100;
        const percent = Math.min((total / required) * 100, 100);
        document.querySelector('.progress-fill').style.width = `${percent}%`;
        document.querySelector('.progress-header span').textContent = `${total} / ${required} Points`;

        const needed = Math.max(required - total, 0);
        const banner = document.getElementById('graduationBanner');
        const title = document.getElementById('graduationTitle');
        const msg = document.getElementById('graduationMsg');
        const pointsNeeded = document.getElementById('pointsNeeded');
        const pointsNeededLabel = document.getElementById('pointsNeededLabel');

        if (total >= required) {
    launchConfetti();
    banner.classList.add('completed');
            title.textContent = '🎓 Graduation Requirement Met!';
            msg.textContent = 'Congratulations! You have earned enough points to graduate.';
            pointsNeeded.textContent = '🎉';
            pointsNeededLabel.textContent = 'All done!';

            // Show gold certificate download banner
            injectCertBanner(user.id);

        } else if (total >= 75) {
            title.textContent = 'Almost There!';
            msg.textContent = `Just ${needed} more points and you're eligible to graduate!`;
            pointsNeeded.textContent = needed;
            pointsNeededLabel.textContent = 'points to go';
        } else if (total >= 50) {
            title.textContent = 'Good Progress!';
            msg.textContent = `You need ${needed} more points to meet the graduation requirement.`;
            pointsNeeded.textContent = needed;
            pointsNeededLabel.textContent = 'points to go';
        } else {
            title.textContent = 'Points Needed to Graduate';
            msg.textContent = 'Keep going! Participate in more activities to earn points.';
            pointsNeeded.textContent = needed;
            pointsNeededLabel.textContent = 'points to go';
        }

        const tbody = document.querySelector('.activities-section tbody');
        tbody.innerHTML = '';
        const recent = myParticipations.slice(-5).reverse();

        if (recent.length === 0) {
            tbody.innerHTML = `<tr><td colspan="4">No activities yet</td></tr>`;
        } else {
            recent.forEach(p => {
                const statusClass = p.status.toLowerCase();
                tbody.innerHTML += `
                    <tr>
                        <td>${p.Activity?.activity_name ?? 'N/A'}</td>
                        <td>${p.Activity?.ActivityCategory?.category_name ?? 'N/A'}</td>
                        <td>${p.points_earned}</td>
                        <td class="${statusClass}">${p.status}</td>
                    </tr>
                `;
            });
        }

        document.getElementById('spinner').style.display = 'none';

    } catch (err) {
        console.error('Dashboard load error:', err);
        document.getElementById('spinner').style.display = 'none';
    }
}

loadDashboard();
checkNotifications();