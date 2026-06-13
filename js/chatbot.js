// ================================================================
// APMS SMART CHATBOT — Persistent across all pages
// Include this file on every page that needs the chatbot
// ================================================================

(function () {

// ── Inject HTML ──────────────────────────────────────────────────
const html = `
<style>
#chatBtn { position:fixed; bottom:28px; right:28px; z-index:8888; cursor:pointer; animation:chatBtnAppear 0.6s cubic-bezier(0.34,1.56,0.64,1) 0.5s both; }
@keyframes chatBtnAppear { from{transform:scale(0) rotate(-180deg);opacity:0} to{transform:scale(1) rotate(0deg);opacity:1} }
.chat-btn-inner { background:linear-gradient(135deg,#1a237e,#3949ab); color:white; border-radius:50px; padding:14px 20px; display:flex; align-items:center; gap:8px; font-family:'Poppins',sans-serif; font-size:13px; font-weight:600; box-shadow:0 6px 24px rgba(26,35,126,0.4); transition:all 0.2s; position:relative; z-index:1; }
#chatBtn:hover .chat-btn-inner { background:linear-gradient(135deg,#283593,#5c6bc0); transform:translateY(-2px); box-shadow:0 10px 30px rgba(26,35,126,0.5); }
#chatBtn.open .chat-btn-inner { border-radius:50%; padding:14px; }
#chatBtn.open .chat-btn-label { display:none; }
.chat-btn-label { white-space:nowrap; }
.chat-btn-ping { position:absolute; top:0; right:0; width:12px; height:12px; background:#4caf50; border-radius:50%; border:2px solid white; animation:pingPulse 2s ease infinite; }
@keyframes pingPulse { 0%,100%{transform:scale(1);opacity:1} 50%{transform:scale(1.4);opacity:0.7} }
.chat-window { position:fixed; bottom:96px; right:28px; width:400px; max-height:600px; background:white; border-radius:20px; box-shadow:0 20px 60px rgba(0,0,0,0.18); z-index:8887; display:flex; flex-direction:column; overflow:hidden; transform:scale(0.85) translateY(20px); opacity:0; pointer-events:none; transform-origin:bottom right; transition:all 0.3s cubic-bezier(0.34,1.3,0.64,1); }
.chat-window.open { transform:scale(1) translateY(0); opacity:1; pointer-events:all; }
.chat-header { background:linear-gradient(135deg,#1a237e,#3949ab); padding:16px 18px; display:flex; align-items:center; justify-content:space-between; flex-shrink:0; }
.chat-header-left { display:flex; align-items:center; gap:12px; }
.chat-avatar { width:40px; height:40px; background:rgba(255,255,255,0.18); border-radius:50%; display:flex; align-items:center; justify-content:center; color:white; font-size:18px; }
.chat-header-text { display:flex; flex-direction:column; }
.chat-header-name { color:white; font-weight:600; font-size:14px; font-family:'Poppins',sans-serif; }
.chat-header-status { display:flex; align-items:center; gap:5px; font-size:11px; color:rgba(255,255,255,0.7); font-family:'Poppins',sans-serif; margin-top:1px; }
.chat-status-dot { width:6px; height:6px; background:#4caf50; border-radius:50%; animation:pingPulse 2s ease infinite; }
.chat-header-right { display:flex; gap:6px; }
.chat-clear-btn,.chat-close-btn { background:rgba(255,255,255,0.12); border:none; color:white; width:32px; height:32px; border-radius:50%; cursor:pointer; display:flex; align-items:center; justify-content:center; font-size:14px; transition:background 0.15s; }
.chat-clear-btn:hover,.chat-close-btn:hover { background:rgba(255,255,255,0.25); }
.chat-messages { flex:1; overflow-y:auto; padding:16px; display:flex; flex-direction:column; gap:10px; scroll-behavior:smooth; }
.chat-messages::-webkit-scrollbar { width:4px; }
.chat-messages::-webkit-scrollbar-thumb { background:#e0e0e0; border-radius:2px; }
.chat-msg { display:flex; gap:8px; animation:msgIn 0.25s ease; }
@keyframes msgIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
.chat-msg.user { flex-direction:row-reverse; }
.chat-msg-avatar { width:28px; height:28px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:12px; flex-shrink:0; margin-top:2px; }
.chat-msg.bot .chat-msg-avatar { background:#e8f0fe; color:#1a237e; font-size:14px; }
.chat-msg.user .chat-msg-avatar { background:#1a237e; color:white; font-weight:700; font-family:'Poppins',sans-serif; }
.chat-bubble { max-width:84%; padding:10px 14px; border-radius:16px; font-size:13px; line-height:1.6; font-family:'Poppins',sans-serif; }
.chat-msg.bot .chat-bubble { background:#f5f7ff; color:#333; border-bottom-left-radius:4px; }
.chat-msg.user .chat-bubble { background:linear-gradient(135deg,#1a237e,#3949ab); color:white; border-bottom-right-radius:4px; }
.chat-bullet { padding-left:8px; margin:2px 0; }
.chat-arrow { padding-left:8px; margin:2px 0; color:#5c6bc0; }
.chat-msg.user .chat-bubble .chat-arrow { color:rgba(255,255,255,0.8); }
.typing-dots { display:flex; gap:4px; align-items:center; padding:4px 2px; }
.typing-dots span { width:7px; height:7px; background:#bbb; border-radius:50%; animation:typingBounce 1.2s ease infinite; }
.typing-dots span:nth-child(2) { animation-delay:0.2s; }
.typing-dots span:nth-child(3) { animation-delay:0.4s; }
@keyframes typingBounce { 0%,60%,100%{transform:translateY(0)} 30%{transform:translateY(-6px)} }
.chat-suggestions { display:flex; flex-wrap:wrap; gap:6px; padding:8px 16px 10px; flex-shrink:0; border-top:1px solid #f0f0f0; }
.chat-suggestions button { background:#f0f4ff; color:#3949ab; border:1px solid #c5cae9; border-radius:20px; padding:5px 12px; font-size:11px; font-weight:500; font-family:'Poppins',sans-serif; cursor:pointer; transition:all 0.15s; white-space:nowrap; }
.chat-suggestions button:hover { background:#1a237e; color:white; border-color:#1a237e; }
.chat-suggestions.hidden { display:none; }
.inline-suggestions { display:flex; flex-wrap:wrap; gap:6px; padding:4px 0 4px 36px; animation:msgIn 0.3s ease; }
.inline-suggestions button { background:#eef2ff; color:#3949ab; border:1px solid #c5cae9; border-radius:20px; padding:4px 11px; font-size:11px; font-weight:500; font-family:'Poppins',sans-serif; cursor:pointer; transition:all 0.15s; }
.inline-suggestions button:hover { background:#1a237e; color:white; border-color:#1a237e; }
.inline-suggestions button:disabled { opacity:0.5; cursor:not-allowed; }
.chat-input-row { display:flex; gap:8px; padding:12px 14px; border-top:1px solid #f0f0f0; flex-shrink:0; background:white; }
#chatInput { flex:1; padding:10px 14px; border:1.5px solid #e8e8e8; border-radius:12px; font-family:'Poppins',sans-serif; font-size:13px; outline:none; transition:border-color 0.2s; color:#333; background:white; }
#chatInput:focus { border-color:#1a237e; }
.chat-send-btn { width:40px; height:40px; background:linear-gradient(135deg,#1a237e,#3949ab); color:white; border:none; border-radius:12px; cursor:pointer; display:flex; align-items:center; justify-content:center; font-size:15px; transition:all 0.2s; flex-shrink:0; }
.chat-send-btn:hover { transform:scale(1.08); box-shadow:0 4px 12px rgba(26,35,126,0.3); }
.chat-send-btn:disabled { opacity:0.5; cursor:not-allowed; transform:none; box-shadow:none; }
body.dark .chat-window { background:#1e1e30 !important; }
body.dark .chat-msg.bot .chat-bubble { background:#252540 !important; color:#e0e0e0 !important; }
body.dark .chat-msg.bot .chat-msg-avatar { background:#1e2a4a !important; color:#7986cb !important; }
body.dark #chatInput { background:#252540 !important; color:#e0e0e0 !important; border-color:#3d3d5c !important; }
body.dark .chat-input-row { border-color:#2d2d44 !important; background:#1e1e30 !important; }
body.dark .chat-suggestions { border-color:#2d2d44 !important; }
body.dark .chat-suggestions button,.dark .inline-suggestions button { background:#1e2a4a !important; color:#7986cb !important; border-color:#3d3d5c !important; }
body.dark .chat-suggestions button:hover,body.dark .inline-suggestions button:hover { background:#1a237e !important; color:white !important; }
body.dark .chat-arrow { color:#7986cb !important; }
</style>

<div id="chatBtn" title="Ask APMS Assistant">
    <div class="chat-btn-inner">
        <i class="fa-solid fa-robot" id="chatBtnIcon"></i>
        <span class="chat-btn-label">Ask AI</span>
    </div>
    <div class="chat-btn-ping"></div>
</div>

<div id="chatWindow" class="chat-window">
    <div class="chat-header">
        <div class="chat-header-left">
            <div class="chat-avatar"><i class="fa-solid fa-robot"></i></div>
            <div class="chat-header-text">
                <div class="chat-header-name">APMS Assistant</div>
                <div class="chat-header-status"><span class="chat-status-dot"></span> Online — Ask me anything</div>
            </div>
        </div>
        <div class="chat-header-right">
            <button class="chat-clear-btn" id="chatClearBtn" title="Clear chat"><i class="fa-solid fa-rotate-right"></i></button>
            <button class="chat-close-btn" id="chatCloseBtn"><i class="fa-solid fa-xmark"></i></button>
        </div>
    </div>
    <div class="chat-messages" id="chatMessages"></div>
    <div class="chat-suggestions" id="chatSuggestions">
        <button onclick="APMS_Chat.sendSuggestion('How many points do I need to graduate?')">🎓 Points to graduate</button>
        <button onclick="APMS_Chat.sendSuggestion('What activities can I do for points?')">🏆 Activity categories</button>
        <button onclick="APMS_Chat.sendSuggestion('How do I upload a certificate?')">📤 Upload certificate</button>
        <button onclick="APMS_Chat.sendSuggestion('Which activities give the most points?')">💰 Most points</button>
    </div>
    <div class="chat-input-row">
        <input type="text" id="chatInput" placeholder="Ask me anything about APMS..." maxlength="300">
        <button class="chat-send-btn" id="chatSendBtn"><i class="fa-solid fa-paper-plane"></i></button>
    </div>
</div>
`;

document.body.insertAdjacentHTML('beforeend', html);

// ── State ────────────────────────────────────────────────────────
let chatOpen = false;
let isTyping = false;
let lastIntent = null;

const STORAGE_KEY_HISTORY  = 'apms_chat_history';
const STORAGE_KEY_OPEN     = 'apms_chat_open';
const STORAGE_KEY_CONTEXT  = 'apms_chat_context';

// ── Intents ──────────────────────────────────────────────────────
const INTENTS = [
        {
            id: 'greeting',
            patterns: ['hello','hi','hey','howdy','good morning','good afternoon','good evening','sup','greetings','hii','helo'],
            response: () => {
                const name = getUserName();
                const h = new Date().getHours();
                const g = h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
                return `${g}, ${name}! 👋\n\nI'm your APMS Assistant. I know everything about:\n\n• 🎓 Activity point requirements\n• 📋 All 5 activity categories & points\n• 📤 How to upload certificates\n• ✅ The 3-level approval process\n• 🏆 Earning your completion certificate\n\nWhat can I help you with?`;
            }
        },
        {
    id: 'points_required',
    patterns: ['points need','points required','need to graduate','graduation points','minimum points','points for degree','point requirement','total points needed','marks needed','how many points do i need','points to graduate','required points'],
            response: () => `🎓 **Points Required to Graduate:**\n\n• Regular B.E./B.Tech (4 years): **100 points**\n• Lateral Entry (direct 2nd year): **75 points**\n\n💡 **Pro tip:** Aim for **12-15 points per semester** — that's just 1-2 activities per semester!\n\n⚠️ Points are **mandatory** for your degree but don't affect SGPA/CGPA at all.`
        },
        {
            id: 'categories',
            patterns: ['categor','what activities','types of activities','which activities','earn points','activity types','what counts','eligible activities','approved activities','what qualifies','list of activities','activity list'],
            response: () => `🏆 **5 AICTE Activity Categories:**\n\n**1. Societal & Community** 🤝\nBlood donation, NGO work, tree plantation, teaching at schools\n→ 10 pts (participant) / 20 pts (organizer)\n\n**2. Technical & Innovation** 💡\nHackathons, internships, patents, publishing papers, startups\n→ 10 pts (participant) / 20 pts (organizer)\n\n**3. Leadership & Professional** 🌟\nClub positions, NPTEL/Coursera courses, IEEE membership, NCC/NSS\n→ 5-10 pts depending on role\n\n**4. Sports, Arts & Wellness** ⚽\nVTU sports, cultural events, yoga, green initiatives\n→ 5 pts (participant) / 10 pts (organizer)\n\n**5. Special/National Initiatives** 🇮🇳\nNISP, entrepreneurship, other approved activities\n→ 5 pts (participant) / 10 pts (organizer)`
        },
        {
            id: 'most_points',
            patterns: ['most points','highest points','max points','maximum points','best activity','which gives more','earn more','more points faster','quickest points','easy points','fast points'],
            response: () => `💰 **Activities That Give the Most Points:**\n\n🥇 **Organize anything = 20 pts!**\nOrganizing hackathons, tech fests, community events — all give **20 points**\n\n🥈 **Technical activities = 10 pts each**\nHackathons, internships, patents, publishing papers\n\n🥉 **Online courses = 10 pts each**\nNPTEL, Coursera, Swayam, edX certifications\n\n🏅 **Leadership positions = 10 pts**\nClass Rep, club positions, resource person at events\n\n💡 **Smart strategy:** 5 online courses (50 pts) + organize 1 event (20 pts) + 3 other activities (30 pts) = **100 pts** ✅`
        },
        {
            id: 'upload_certificate',
            patterns: ['upload','submit certificate','how to submit','certificate upload','upload proof','submit proof','how to claim','claim points','add certificate','attach certificate','upload document','upload certificate'],
            response: () => `📤 **How to Upload a Certificate:**\n\n• **Step 1:** Click **"Certificates"** in the sidebar\n• **Step 2:** Select the activity from your registered list\n• **Step 3:** Upload your file (JPG, PNG, or PDF — max 5MB)\n• **Step 4:** Click Submit\n\n✅ Your mentor gets notified automatically!\n\n⚠️ **Important:** Submit within **30 days** of the activity!\n\n📋 **Accepted proof:**\n• Certificate with organizer's seal\n• Company/organization letter\n• Geo-tagged photos\n• Self-attested report (~250 words)\n• Course completion screenshot`
        },
        {
            id: 'approval_process',
            patterns: ['approv','verif','after upload','what happens after','mentor approv','how long','when approved','who approves','approval process','get approved','review process','pending'],
            response: () => `✅ **3-Level Verification Process:**\n\n**Level 1 — Faculty Mentor** 👨‍🏫\nVerifies your documents, checks authenticity\n→ Forwards to department\n\n**Level 2 — Dept SAP Coordinator** 🏢\nReviews completeness, maintains department ledger\n→ Forwards monthly to college\n\n**Level 3 — College SAP Coordinator** 🎓\nFinal audit, officially updates your record\n\n📱 **Track status:** Check **Notifications** page — you get alerts at every step!\n\n💡 Points are added to your total as soon as your mentor approves.`
        },
        {
            id: 'rejection',
            patterns: ['reject','rejected','what if reject','denied','not approved','resubmit','submission rejected','certificate rejected','wrong category'],
            response: () => `❌ **If Your Certificate is Rejected:**\n\nDon't worry — you can fix and resubmit!\n\n• **Check the reason** in your Notifications — mentor leaves remarks\n• **Fix the issue** — usually missing seal, unclear photo, or incomplete report\n• **Resubmit** with corrected documents via Certificates page\n• **Contact your mentor** if you're unsure what went wrong\n\n💡 **Common rejection reasons:**\n• Certificate without organizer's official seal\n• Activity not matching the claimed category\n• Submission after 30-day deadline\n• Incomplete self-attested report`
        },
        {
            id: 'deadline',
            patterns: ['deadline','30 days','how many days','days to submit','submission deadline','when to submit','time limit','how long to submit','submit within','expiry'],
            response: () => `⏰ **Submission Deadline — 30 Days!**\n\nYou have **30 days** from the activity completion date to submit proof.\n\n📅 Example: Activity on June 1st → Submit by **July 1st**\n\n⚠️ **Late submissions may not be accepted!**\n\n💡 **Best practice:** Upload immediately after the activity — don't wait!\n\n📲 The system timestamps your submission so your mentor can see exactly when you uploaded.`
        },
        {
            id: 'missed_deadline',
            patterns: ['missed deadline','too late','after 30 days','past deadline','forgot to submit','late submission','expired deadline'],
            response: () => `😟 **Missed the 30-Day Deadline?**\n\nHere's what to do:\n\n• **Talk to your Faculty Mentor directly** — explain the situation honestly\n• **Mentors have discretion** to accept late submissions in genuine cases\n• **Bring all your documents** — a strong paper trail helps\n• **Don't repeat it** — set phone reminders right after attending activities!\n\n💡 **Prevention:** Add a reminder to your phone on the day of every activity to upload within the week.`
        },
        {
            id: 'semester_target',
            patterns: ['per semester','semester target','each semester','semester points','how many per semester','points this semester','semester plan','pace','planning'],
            response: () => `📅 **Recommended Semester-by-Semester Plan:**\n\n• Sem 1-2: 12-15 pts → Running total: 24-30 pts\n• Sem 3-4: 12-15 pts → Running total: 48-60 pts\n• Sem 5-6: 12-15 pts → Running total: 72-90 pts\n• Sem 7-8: 10+ pts → **100 pts ✅**\n\n⚠️ By Sem 6 you should be at **75+ points** to avoid the watch list!\n\n💡 Just **1-2 activities per semester** keeps you comfortably on track.`
        },
        {
            id: 'watch_list',
            patterns: ['watch list','watchlist','fall behind','what happens if fail','below 50','not enough points','worry about points','behind on points','at risk','watch list','fail to complete'],
            response: () => `⚠️ **The Watch List:**\n\n**Triggers when:** Below required points by end of **6th semester**\n\n**What happens:**\n• Placed on the "watch list"\n• Mandatory counseling sessions\n• Special catch-up opportunities provided\n• If STILL incomplete by final deadline → **degree withheld** (per AICTE)\n\n🎯 **Avoid this by starting early!** Even 1 activity per semester adds up quickly.`
        },
        {
            id: 'online_courses',
            patterns: ['online course','nptel','swayam','coursera','edx','mooc','certification','online learning','udemy','linkedin learning'],
            response: () => `💻 **Online Courses for Points:**\n\nCategory: **Leadership & Professional Development**\n\n• NPTEL / Swayam courses: **10 pts each**\n• Coursera / edX courses: **10 pts each**\n• Professional certifications: **10 pts each**\n• HackerRank / LeetCode badges: **10 pts each**\n• CodeChef recognition: **10 pts**\n\n**Proof needed:** Screenshot of completion certificate with your name and date\n\n💡 **NPTEL courses are free** and highly recognized — perfect for stacking points fast!`
        },
        {
            id: 'internship',
            patterns: ['internship','industrial training','intern','work experience','company training','placement'],
            response: () => `💼 **Internships for Points:**\n\nCategory: **Technical & Innovation**\n\n• Must be **outside your curriculum** (not the mandatory one)\n• Minimum duration: **8 hours**\n• Participant: **10 pts** / Organizer: **20 pts**\n\n**Proof needed:**\n• Official letter from company on letterhead\n• Attendance log\n• Self-attested report (~250 words)\n\n⚠️ Your college's **mandatory internship does NOT count** — only extra ones do!`
        },
        {
            id: 'hackathon',
            patterns: ['hackathon','ideathon','coding competition','project expo','tech competition','coding contest','techfest','tech fest'],
            response: () => `💡 **Hackathons & Competitions:**\n\nCategory: **Technical & Innovation**\n\n• Participant: **10 pts** / Organizer: **20 pts**\n• Minimum 8 hours duration\n\n**All count:**\n• Internal college hackathons\n• Inter-college competitions\n• National / online hackathons\n• Project expos & ideathons\n\n**Proof:** Participation certificate with organizer's seal\n\n🏆 Winning or ranking doesn't change the points — just participating counts!`
        },
        {
            id: 'nss_ncc',
            patterns: ['nss','ncc','national service scheme','national cadet corps','community service','social service','volunteering','blood donation','ngo'],
            response: () => `🫡 **NCC / NSS & Community Service:**\n\n**NCC/NSS (Leadership & Professional):**\n• Active member: **5 pts per activity**\n• Leadership position: **10 pts per activity**\n\n**Community activities (Societal & Community):**\n• Blood donation: **10 pts**\n• NGO volunteering: **10 pts**\n• Tree plantation: **10 pts**\n• Teaching at local schools: **10 pts**\n\n**Proof:** Official letter/certificate from NCC/NSS coordinator or NGO`
        },
        {
            id: 'organizer_bonus',
            patterns: ['organiz','double points','organize event','event organizer','become organizer','organizing','coordinator','convenor','host event'],
            response: () => `🌟 **Organizer Bonus — 2x Points!**\n\nOrganizing any activity earns **double** vs participating:\n\n• Hackathon: Participate=10 pts | Organize=**20 pts**\n• Workshop: Participate=10 pts | Organize=**20 pts**\n• Blood drive: Participate=10 pts | Organize=**20 pts**\n• Sports event: Participate=5 pts | Organize=**10 pts**\n\n**How to become an organizer:**\n• Join a college club or association\n• Volunteer to coordinate department events\n• Become Class Representative\n• Coordinate an NSS/NCC camp\n\n💡 Organize just **5 events = 100 points!** 🎓`
        },
        {
            id: 'completion_certificate',
            patterns: ['completion certificate','certificate of completion','100 points certificate','download certificate','generate certificate','auto certificate','final certificate','sjec certificate'],
            response: () => `🏆 **Your AICTE Completion Certificate:**\n\nAt **100 points**, APMS auto-generates your official certificate!\n\n**What happens:**\n• Mentor approves → you hit 100 points\n• APMS instantly generates your PDF certificate\n• A 🏆 **gold banner** appears on your Dashboard\n• Click **"Download Certificate"** to save your PDF\n\n**Your certificate includes:**\n• Full name & USN\n• Official SJEC letterhead\n• Date of completion\n• Unique Certificate ID: SJEC-AICTE-[USN]-[Year]\n\n🎉 Share it on LinkedIn — it's a real achievement!`
        },
        {
            id: 'register_activity',
            patterns: ['register','how to register','sign up activity','join activity','enroll','participate how','how to join','apply activity'],
            response: () => `🎯 **How to Register for an Activity:**\n\n• **Step 1:** Click **"Activities"** in the sidebar\n• **Step 2:** Browse the activities grid\n• **Step 3:** Filter by category or status if needed\n• **Step 4:** Click **"Register Now"** on any open activity\n• **Step 5:** You'll see a green "Registered" badge ✅\n\n**After registering:**\n→ Attend the activity\n→ Collect your certificate/proof\n→ Upload within **30 days**\n→ Wait for mentor approval\n→ Points added to your total! 🎓`
        },
        {
            id: 'lateral_entry',
            patterns: ['lateral','lateral entry','second year direct','direct entry','le student','lateral student','direct admission'],
            response: () => `📝 **Lateral Entry Students:**\n\nGood news — you need fewer points!\n\n• Lateral entry (direct 2nd year): **75 points** ✅\n• Regular students: 100 points\n\n**Everything else is the same:**\n• Same 5 activity categories\n• Same point values\n• Same 30-day submission deadline\n• Same verification process\n\n💡 With 6 semesters (Sem 3-8), aim for **12-13 pts/semester** to comfortably reach 75!`
        },
        {
    id: 'check_progress',
    patterns: ['check progress','my points','how many points do i have','how many points i have','points so far','current points','view points','points balance','see my points','how much points do i have','points now','my current points','points i have','how many do i have','points earned','i have how many'],
            response: () => `📊 **Check Your Progress:**\n\nGo to your **Dashboard** (first item in sidebar):\n\n• 📈 Total points earned so far\n• 🎯 Points still needed\n• ✅ Approved activities count\n• ⏳ Pending approvals\n• 📉 Visual progress bar\n\n💡 The progress bar turns **gold** when you hit 100 points! 🏆\n\nAlso check **Notifications** for real-time approval updates.`
        },
        {
            id: 'mentor_contact',
            patterns: ['contact mentor','reach mentor','mentor email','mentor phone','talk to mentor','find mentor','who is my mentor','mentor details','my mentor'],
            response: () => `👨‍🏫 **Contact Your Mentor:**\n\nScroll up on this page — your **Mentor Card** shows:\n• 👤 Full name\n• 🏢 Department\n• ✉️ Email address\n• 📞 Phone number\n\n**Click "Send Email"** to open your email client directly.\n\n💡 **Contact your mentor when:**\n• Certificate rejected — need clarification\n• Missed the 30-day deadline\n• Unsure which category an activity falls under\n• Any approval-related queries`
        },
        {
            id: 'proof_required',
            patterns: ['proof','evidence','what proof','documents needed','what to submit','required documents','certificate needed','what document','what to upload','acceptable proof'],
            response: () => `📋 **Acceptable Proof Documents:**\n\n✅ **Always accepted:**\n• Certificate with organizer's **official seal & signature**\n• Official letter from organization (on letterhead)\n\n✅ **Also accepted:**\n• Geo-tagged photographs of the event\n• Self-attested report (~250 words) signed by Faculty Mentor\n• Screenshots of course completion\n\n❌ **NOT accepted:**\n• Photos without any official verification\n• Certificates without seal/signature\n• Submissions after 30-day deadline\n• Curriculum-based activities`
        },
        {
            id: 'thanks',
            patterns: ['thank','thanks','thank you','thx','ty','appreciate','helpful','great','awesome','nice','perfect','wow'],
            response: () => {
                const r = [
                    `😊 Happy to help! You're going to crush those 100 points. Anything else? 🎓`,
                    `🙌 Anytime! Best of luck with your activities!`,
                    `😄 Glad I could help! Start early, submit on time = graduate stress-free! 🏆`,
                ];
                return r[Math.floor(Math.random() * r.length)];
            }
        },
        {
            id: 'help',
            patterns: ['help','what can you do','what do you know','capabilities','topics','what can i ask','guide me','menu','options'],
            response: () => `🤖 **APMS Assistant — What I Can Help With:**\n\n🎓 **Points & Planning**\n• How many points to graduate\n• Semester targets & planning\n• Watch list & consequences\n\n📋 **Activities**\n• All 5 categories with examples\n• Which activities give most points\n• Internships, hackathons, NCC/NSS\n• Online courses & certifications\n\n📤 **Certificate Process**\n• How to upload certificates\n• What proof is accepted\n• 30-day deadline rules\n• What to do if rejected\n\n✅ **Verification**\n• 3-level approval process\n• How to track your status\n• Contacting your mentor\n\nJust type naturally — I understand full sentences! 💬`
        },
    ];

// ── NLP Engine ───────────────────────────────────────────────────
function normalizeText(t) {
    return t.toLowerCase().replace(/[^\w\s]/g,' ').replace(/\s+/g,' ').trim();
}

function wordSim(a, b) {
    if (a === b) return 1;
    if (a.includes(b) || b.includes(a)) return 0.85;
    if (Math.abs(a.length - b.length) > 2) return 0;
    let diff = 0;
    const min = Math.min(a.length, b.length);
    for (let i = 0; i < min; i++) { if (a[i] !== b[i]) diff++; }
    diff += Math.abs(a.length - b.length);
    return diff <= 2 ? (1 - diff / Math.max(a.length, b.length)) : 0;
}

function matchIntent(input) {
    const norm = normalizeText(input);
    const words = norm.split(' ');
    let best = null, bestScore = 0;

    // Load saved context
    const ctx = JSON.parse(localStorage.getItem(STORAGE_KEY_CONTEXT) || '[]');
    const savedLastIntent = ctx.length ? ctx[ctx.length - 1]?.intent : null;

    for (const intent of INTENTS) {
        let score = 0;
        for (const pat of intent.patterns) {
            if (norm.includes(pat)) { score += pat.length * 3; continue; }
            const pw = pat.split(' ');
            for (const p of pw) {
                for (const w of words) {
                    const s = wordSim(w, p);
                    if (s >= 0.8) score += p.length * s;
                }
            }
        }
        // Context boost
        const boosts = {
            'upload_certificate': ['approval_process','proof_required','deadline'],
            'approval_process': ['rejection','mentor_contact'],
            'categories': ['most_points','online_courses','internship','hackathon'],
            'points_required': ['semester_target','categories','watch_list'],
            'rejection': ['upload_certificate','mentor_contact','proof_required'],
        };
        if (savedLastIntent && boosts[savedLastIntent]?.includes(intent.id)) score *= 1.3;
        if (score > bestScore) { bestScore = score; best = intent; }
    }
    return bestScore > 2 ? best : null;
}

// ── Persistence helpers ──────────────────────────────────────────
function saveHistory(messages) {
    // Save last 30 messages only
    const trimmed = messages.slice(-30);
    localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(trimmed));
}

function loadHistory() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY_HISTORY) || '[]'); } catch(e) { return []; }
}

function saveChatOpen(open) { localStorage.setItem(STORAGE_KEY_OPEN, open ? '1' : '0'); }
function wasChatOpen() { return localStorage.getItem(STORAGE_KEY_OPEN) === '1'; }

function saveContext(ctx) { localStorage.setItem(STORAGE_KEY_CONTEXT, JSON.stringify(ctx.slice(-10))); }
function loadContext() { try { return JSON.parse(localStorage.getItem(STORAGE_KEY_CONTEXT) || '[]'); } catch(e) { return []; } }

// ── Helpers ──────────────────────────────────────────────────────
function getUserName() {
    try { return JSON.parse(localStorage.getItem('user'))?.s_name?.split(' ')[0] || 'there'; } catch(e) { return 'there'; }
}
function getUserInitials() {
    try { return JSON.parse(localStorage.getItem('user'))?.s_name?.split(' ').map(w=>w[0]).join('').slice(0,2)||'U'; } catch(e) { return 'U'; }
}

function escapeHtml(t) {
    return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function formatMessage(text) {
    return escapeHtml(text)
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/•\s(.+)/g, '<div class="chat-bullet">• $1</div>')
        .replace(/→\s(.+)/g, '<div class="chat-arrow">→ $1</div>')
        .replace(/✅\s(.+)/g, '<div class="chat-bullet">✅ $1</div>')
        .replace(/❌\s(.+)/g, '<div class="chat-bullet">❌ $1</div>')
        .replace(/\n/g, '<br>');
}

// ── Render history from storage ──────────────────────────────────
function renderHistory() {
    const history = loadHistory();
    if (history.length === 0) return false;

    const msgs = document.getElementById('chatMessages');
    history.forEach(item => {
        const div = document.createElement('div');
        if (item.type === 'bot') {
            div.className = 'chat-msg bot';
            div.innerHTML = `<div class="chat-msg-avatar"><i class="fa-solid fa-robot"></i></div><div class="chat-bubble">${item.html}</div>`;
            msgs.appendChild(div);

        } else {
            div.className = 'chat-msg user';
            div.innerHTML = `<div class="chat-bubble">${escapeHtml(item.text)}</div><div class="chat-msg-avatar">${getUserInitials()}</div>`;
            msgs.appendChild(div);
        }
    });

    // Show page-change notice
    const notice = document.createElement('div');
    notice.style.cssText = 'text-align:center;font-size:11px;color:#bbb;padding:4px 0;font-family:Poppins,sans-serif;';
    notice.textContent = `— continued from previous page —`;
    msgs.appendChild(notice);

    msgs.scrollTop = msgs.scrollHeight;
    return true;
}

// ── UI Actions ───────────────────────────────────────────────────
function addBotMessage(text) {
    const msgs = document.getElementById('chatMessages');
    msgs.querySelectorAll('.inline-suggestions').forEach(el => el.remove());

    const html = formatMessage(text);
    const div = document.createElement('div');
    div.className = 'chat-msg bot';
    div.innerHTML = `<div class="chat-msg-avatar"><i class="fa-solid fa-robot"></i></div><div class="chat-bubble">${html}</div>`;
    msgs.appendChild(div);


    msgs.scrollTop = msgs.scrollHeight;

    // Save to history
    const history = loadHistory();
    history.push({ type: 'bot', html });
    saveHistory(history);
}

function addUserMessage(text) {
    const msgs = document.getElementById('chatMessages');
    msgs.querySelectorAll('.inline-suggestions').forEach(el => el.remove());

    const div = document.createElement('div');
    div.className = 'chat-msg user';
    div.innerHTML = `<div class="chat-bubble">${escapeHtml(text)}</div><div class="chat-msg-avatar">${getUserInitials()}</div>`;
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;

    // Save to history
    const history = loadHistory();
    history.push({ type: 'user', text });
    saveHistory(history);
}

function showTyping() {
    const msgs = document.getElementById('chatMessages');
    const div = document.createElement('div');
    div.className = 'chat-msg bot'; div.id = 'typingIndicator';
    div.innerHTML = `<div class="chat-msg-avatar"><i class="fa-solid fa-robot"></i></div><div class="chat-bubble"><div class="typing-dots"><span></span><span></span><span></span></div></div>`;
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
}

function removeTyping() { document.getElementById('typingIndicator')?.remove(); }

function hideSuggestions() { document.getElementById('chatSuggestions')?.classList.add('hidden'); }

// ── Toggle ───────────────────────────────────────────────────────
function toggleChat() {
    chatOpen = !chatOpen;
    document.getElementById('chatBtn').classList.toggle('open', chatOpen);
    document.getElementById('chatWindow').classList.toggle('open', chatOpen);
    document.getElementById('chatBtnIcon').className = chatOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-robot';
    saveChatOpen(chatOpen);

    if (chatOpen) {
        const msgs = document.getElementById('chatMessages');
        if (msgs.children.length === 0) {
            // Try to restore history first
            const restored = renderHistory();
            if (!restored) {
                setTimeout(() => addWelcomeMessage(), 300);
            }
        }
        setTimeout(() => document.getElementById('chatInput')?.focus(), 400);
    }
}

function addWelcomeMessage() {
    const name = getUserName();
    addBotMessage(
        `Hi ${name}! 👋 I'm your APMS Assistant.\n\nI can help you with activity points, certificate uploads, approval process, categories, and more.\n\nJust type your question!`
    );
}

// ── Send messages ────────────────────────────────────────────────
async function sendMessageWithText(text) {
    if (isTyping) return;
    isTyping = true;
    hideSuggestions();
    addUserMessage(text);

    const btn = document.getElementById('chatSendBtn');
    if (btn) btn.disabled = true;
    showTyping();
    await new Promise(r => setTimeout(r, 500 + Math.random() * 500));
    removeTyping();

    const intent = matchIntent(text);
    const ctx = loadContext();

    if (intent) {
        lastIntent = intent.id;
        const response = typeof intent.response === 'function' ? intent.response() : intent.response;
        addBotMessage(response);
        ctx.push({ intent: intent.id });
        saveContext(ctx);
    } else {
        addBotMessage(
            `🤔 I'm not sure about that. Try asking:\n\n• "How many points do I need?"\n• "What activities count?"\n• "How do I upload a certificate?"\n• "How does approval work?"\n• "Tell me about hackathons"\n• "What is the watch list?"`
        );
    }

    isTyping = false;
    if (btn) btn.disabled = false;
    document.getElementById('chatInput')?.focus();
}

async function sendSuggestion(text) { await sendMessageWithText(text); }
async function handleSuggestion(text, btn) {
    btn.closest('.inline-suggestions')?.querySelectorAll('button').forEach(b => b.disabled = true);
    await sendMessageWithText(text);
}

async function sendMessage() {
    const input = document.getElementById('chatInput');
    const text = input?.value.trim();
    if (!text || isTyping) return;
    input.value = '';
    await sendMessageWithText(text);
}

function clearChat() {
    localStorage.removeItem(STORAGE_KEY_HISTORY);
    localStorage.removeItem(STORAGE_KEY_CONTEXT);
    lastIntent = null;
    document.getElementById('chatMessages').innerHTML = '';
    document.getElementById('chatSuggestions')?.classList.remove('hidden');
    setTimeout(() => addWelcomeMessage(), 100);
}

// ── Event listeners ──────────────────────────────────────────────
document.getElementById('chatBtn').addEventListener('click', toggleChat);
document.getElementById('chatCloseBtn').addEventListener('click', toggleChat);
document.getElementById('chatClearBtn').addEventListener('click', clearChat);
document.getElementById('chatSendBtn').addEventListener('click', sendMessage);
document.getElementById('chatInput').addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
});

// ── Auto-restore if was open ─────────────────────────────────────
if (wasChatOpen()) {
    setTimeout(() => toggleChat(), 600);
}

// ── Expose public API ────────────────────────────────────────────
window.APMS_Chat = { sendSuggestion, handleSuggestion, sendMessage, clearChat, toggleChat };

})();