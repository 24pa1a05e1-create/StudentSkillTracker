const app = {
    currentUser: null,

    // --- UI Navigation & Setup ---
    init: () => { app.showLanding(); },

    showLanding: () => {
        document.getElementById('view-landing').classList.remove('hidden-view');
        document.getElementById('view-login').classList.add('hidden-view');
        document.getElementById('view-dashboard').classList.add('hidden-view');
        document.getElementById('nav-user-info').classList.add('hidden');
        document.getElementById('login-form').reset();
    },

    showLogin: (role) => {
        document.getElementById('view-landing').classList.add('hidden-view');
        document.getElementById('view-login').classList.remove('hidden-view');
        
        document.getElementById('login-role').value = role;
        const title = role === 'hod' ? 'HOD Login' : role === 'teacher' ? 'Teacher Login' : 'Student Login';
        document.getElementById('login-title').innerText = title;

        // Set the large top icon based on role
        const iconDiv = document.getElementById('login-icon');
        const icons = {
            'hod': '<i class="ph-fill ph-buildings text-indigo-600"></i>',
            'teacher': '<i class="ph-fill ph-chalkboard-teacher text-emerald-600"></i>',
            'student': '<i class="ph-fill ph-graduation-cap text-blue-600"></i>'
        };
        iconDiv.innerHTML = icons[role];
        
        // Pre-fill for demo
        document.getElementById('login-username').value = `${role}1`;
        document.getElementById('login-password').value = 'pass';
    },

    // --- Authentication ---
    handleLogin: (e) => {
        e.preventDefault();
        const user = document.getElementById('login-username').value.trim();
        const pass = document.getElementById('login-password').value.trim();
        const expectedRole = document.getElementById('login-role').value;

        const dbUser = mockDB.users[user];
        if (dbUser && dbUser.password === pass && dbUser.role === expectedRole) {
            app.currentUser = dbUser;
            app.showToast(`Welcome back, ${dbUser.name}!`, 'success');
            app.loadDashboard();
        } else {
            app.showToast('Invalid credentials or wrong portal.', 'error');
        }
    },

    logout: () => {
        if(!app.currentUser) return;
        app.currentUser = null;
        app.showToast('Logged out successfully.', 'info');
        app.showLanding();
    },

    // --- Dashboard Routing ---
    loadDashboard: () => {
        document.getElementById('view-login').classList.add('hidden-view');
        document.getElementById('view-dashboard').classList.remove('hidden-view');
        
        const navInfo = document.getElementById('nav-user-info');
        navInfo.classList.remove('hidden');
        navInfo.classList.add('flex');
        document.getElementById('nav-user-name').innerText = app.currentUser.name;
        document.getElementById('nav-user-role').innerText = app.currentUser.role;
        document.getElementById('nav-user-avatar').innerText = app.currentUser.name.charAt(0).toUpperCase();

        const content = document.getElementById('dashboard-content');
        content.innerHTML = ''; 

        if (app.currentUser.role === 'student') app.renderStudentDashboard(content);
        else if (app.currentUser.role === 'teacher') app.renderTeacherDashboard(content);
        else if (app.currentUser.role === 'hod') app.renderHodDashboard(content);
    },

    // ==========================================
    // STUDENT VIEW
    // ==========================================
    renderStudentDashboard: (container) => {
        const studentData = mockDB.students[app.currentUser.studentId];
        container.innerHTML = `
            <div class="mb-8 flex justify-between items-end fade-in">
                <div>
                    <span class="text-indigo-600 font-bold tracking-wider uppercase text-sm mb-1 block">Overview</span>
                    <h2 class="text-4xl font-extrabold text-slate-900 tracking-tight">Student Dashboard</h2>
                </div>
            </div>
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div class="space-y-8 fade-in" style="animation-delay: 0.1s">
                    <div class="glass rounded-3xl shadow-sm border border-white/80 p-7">
                        <h3 class="text-xl font-bold mb-5 flex items-center gap-2 text-slate-800">
                            <div class="p-2 bg-yellow-100 text-yellow-600 rounded-lg"><i class="ph-fill ph-lightning"></i></div> My Skills
                        </h3>
                        <div class="flex flex-wrap gap-2 mb-5">
                            ${studentData.skills.map(s => `<span class="bg-white shadow-sm text-indigo-700 text-sm px-3 py-1.5 rounded-xl font-bold border border-indigo-50">${s}</span>`).join('')}
                        </div>
                        <div class="flex gap-2">
                            <input type="text" id="new-skill-input" placeholder="Add a new skill" class="flex-grow px-4 py-2.5 text-sm border border-slate-200 rounded-xl outline-none font-medium bg-white/50 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all">
                            <button onclick="app.addSkill()" class="bg-slate-800 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-slate-900 transition-colors">Add</button>
                        </div>
                        <div class="mt-6 border-t border-slate-200/60 pt-6">
                            <button onclick="app.getAiAdvice()" id="btn-ai-advice" class="w-full bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 transition-colors text-white px-4 py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2">
                                <i class="ph-fill ph-sparkle text-lg"></i> Get AI Skill Advice
                            </button>
                            <div id="ai-advice-container" class="mt-4 p-4 bg-purple-50/80 rounded-xl border border-purple-200 text-sm hidden"></div>
                        </div>
                    </div>
                    <div class="glass rounded-3xl shadow-sm border border-white/80 p-7">
                        <h3 class="text-xl font-bold mb-5 flex items-center gap-2 text-slate-800">
                            <div class="p-2 bg-emerald-100 text-emerald-600 rounded-lg"><i class="ph-fill ph-books"></i></div> Enrolled Courses
                        </h3>
                        <ul class="space-y-3">
                            ${studentData.courses.map(c => `
                                <li class="bg-white/60 p-4 rounded-2xl border border-white">
                                    <div class="font-bold text-slate-800 text-lg">${c.name}</div>
                                    <div class="flex justify-between items-center text-sm mt-2">
                                        <span class="px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wide ${c.status === 'Completed' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'}">${c.status}</span>
                                        <span class="font-extrabold text-lg ${c.grade.includes('A') ? 'text-emerald-600' : 'text-blue-600'}">${c.grade}</span>
                                    </div>
                                </li>
                            `).join('')}
                        </ul>
                    </div>
                </div>
                <div class="lg:col-span-2 fade-in" style="animation-delay: 0.2s">
                    <div class="glass rounded-3xl shadow-sm border border-white/80 p-7 h-full">
                        <h3 class="text-xl font-bold mb-5 flex items-center gap-2 text-slate-800">
                            <div class="p-2 bg-blue-100 text-blue-600 rounded-lg"><i class="ph-fill ph-rocket-launch"></i></div> Opportunities Board
                        </h3>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
                            ${mockDB.opportunities.map(opp => app.generateOpportunityCard(opp)).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    addSkill: () => {
        const input = document.getElementById('new-skill-input');
        const skill = input.value.trim();
        if (!skill) return;
        mockDB.students[app.currentUser.studentId].skills.push(skill);
        app.showToast(`Skill '${skill}' added successfully!`, 'success');
        app.loadDashboard(); 
    },

    // ==========================================
    // TEACHER VIEW
    // ==========================================
    renderTeacherDashboard: (container) => {
        container.innerHTML = `
            <div class="mb-8 flex justify-between items-end fade-in">
                <div>
                    <span class="text-emerald-600 font-bold tracking-wider uppercase text-sm mb-1 block">Management</span>
                    <h2 class="text-4xl font-extrabold text-slate-900 tracking-tight">Teacher Dashboard</h2>
                </div>
            </div>
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div class="lg:col-span-2 glass rounded-3xl shadow-sm border border-white/80 p-7 fade-in" style="animation-delay: 0.1s">
                    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-200/60 pb-4 mb-5 gap-4">
                        <h3 class="text-xl font-bold flex items-center gap-2 text-slate-800">
                            <div class="p-2 bg-blue-100 text-blue-600 rounded-lg"><i class="ph-fill ph-users"></i></div> Track Students
                        </h3>
                        <div class="relative w-full sm:w-64">
                            <i class="ph-bold ph-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"></i>
                            <input type="text" onkeyup="app.filterStudents('teacher-student-list', this.value)" placeholder="Search ID..." class="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-xl outline-none font-medium bg-white/70 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all">
                        </div>
                    </div>
                    <div class="overflow-x-auto rounded-xl border border-slate-100 bg-white/40">
                        <table class="w-full text-left border-collapse">
                            <thead>
                                <tr class="bg-white/60 text-slate-600 border-b border-slate-200">
                                    <th class="p-4 font-bold text-sm">Student ID</th>
                                    <th class="p-4 font-bold text-sm">Name</th>
                                    <th class="p-4 font-bold text-sm text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody id="teacher-student-list" class="divide-y divide-slate-100">
                                ${Object.keys(mockDB.students).map(id => `
                                <tr class="hover:bg-white/80 transition-colors">
                                    <td class="p-4 text-sm font-bold text-slate-800"><code class="bg-slate-100 px-2 py-1 rounded-md">${id}</code></td>
                                    <td class="p-4 text-sm font-medium text-slate-700">${mockDB.students[id].name}</td>
                                    <td class="p-4 text-right">
                                        <button onclick="app.showStudentProfile('${id}')" class="text-blue-600 hover:bg-blue-100 bg-blue-50 px-3 py-1.5 rounded-lg text-sm font-bold mr-2 transition-colors">View</button>
                                        <button onclick="app.showUpdateStudentModal('${id}')" class="text-indigo-600 hover:bg-indigo-100 bg-indigo-50 px-3 py-1.5 rounded-lg text-sm font-bold transition-colors">Update</button>
                                    </td>
                                </tr>`).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>
                <div class="glass rounded-3xl shadow-sm border border-white/80 p-7 fade-in" style="animation-delay: 0.2s">
                    <h3 class="text-xl font-bold border-b border-slate-200/60 pb-4 mb-5 flex items-center gap-2 text-slate-800">
                        <div class="p-2 bg-orange-100 text-orange-600 rounded-lg"><i class="ph-fill ph-megaphone"></i></div> Post Opportunity
                    </h3>
                    <form onsubmit="app.handlePostOpportunity(event)" class="space-y-4">
                        <input type="text" id="opp-title" placeholder="Title" required class="w-full px-4 py-2.5 bg-white/60 border border-slate-200 rounded-xl outline-none text-sm font-medium focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all">
                        <select id="opp-type" class="w-full px-4 py-2.5 bg-white/60 border border-slate-200 rounded-xl outline-none text-sm font-medium appearance-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all">
                            <option value="Hackathon">Hackathon</option>
                            <option value="Internship">Internship</option>
                        </select>
                        <div class="flex justify-between items-center">
                            <label class="text-sm font-bold text-slate-700">Description</label>
                            <button type="button" onclick="app.draftOpportunityDesc()" class="text-xs bg-purple-100 hover:bg-purple-200 text-purple-700 px-2 py-1 rounded-md font-bold flex items-center gap-1 transition-colors">✨ AI Draft</button>
                        </div>
                        <textarea id="opp-desc" required rows="4" class="w-full px-4 py-3 bg-white/60 border border-slate-200 rounded-xl outline-none text-sm font-medium resize-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all"></textarea>
                        <button type="submit" class="w-full bg-slate-900 hover:bg-black text-white py-3 rounded-xl text-sm font-bold transition-colors">Publish Post</button>
                    </form>
                </div>
            </div>
            <div id="dashboard-modal-container"></div>
        `;
    },

    showUpdateStudentModal: (studentId) => {
        const s = mockDB.students[studentId];
        document.getElementById('dashboard-modal-container').innerHTML = `
            <div class="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-50 flex items-center justify-center p-4 fade-in" id="update-modal">
                <div class="glass bg-white/90 rounded-[2rem] shadow-2xl w-full max-w-md p-6 border border-white">
                    <div class="flex justify-between items-center mb-4">
                        <h3 class="font-extrabold text-xl text-slate-800">Update: ${s.name}</h3>
                        <button onclick="document.getElementById('update-modal').remove()" class="text-red-500 hover:bg-red-50 p-2 rounded-full font-bold transition-colors"><i class="ph-bold ph-x text-xl"></i></button>
                    </div>
                    <form onsubmit="app.handleUpdateStudentCourse(event, '${studentId}')" class="space-y-4">
                        <input type="text" id="update-course-name" placeholder="Course Name" required class="w-full px-4 py-3 border rounded-xl outline-none text-sm focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all">
                        <div class="flex gap-3">
                            <select id="update-course-status" class="w-1/2 px-4 py-3 border rounded-xl outline-none text-sm focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all">
                                <option value="Enrolled">Enrolled</option><option value="Completed">Completed</option>
                            </select>
                            <input type="text" id="update-course-grade" placeholder="Grade" class="w-1/2 px-4 py-3 border rounded-xl outline-none text-sm focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all">
                        </div>
                        <button type="submit" class="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-bold mt-2 transition-colors">Save Changes</button>
                    </form>
                </div>
            </div>
        `;
    },

    handleUpdateStudentCourse: (e, studentId) => {
        e.preventDefault();
        const courseName = document.getElementById('update-course-name').value;
        const status = document.getElementById('update-course-status').value;
        const grade = document.getElementById('update-course-grade').value || 'Pending';

        const s = mockDB.students[studentId];
        const idx = s.courses.findIndex(c => c.name.toLowerCase() === courseName.toLowerCase());
        if (idx >= 0) s.courses[idx] = { name: courseName, status, grade };
        else s.courses.push({ name: courseName, status, grade });

        document.getElementById('update-modal').remove();
        app.showToast(`Updated ${s.name}`, 'success');
        app.loadDashboard(); 
    },

    // ==========================================
    // HOD VIEW
    // ==========================================
    renderHodDashboard: (container) => {
        const totalStudents = Object.keys(mockDB.students).length;
        container.innerHTML = `
            <div class="mb-8 flex justify-between items-end fade-in">
                <div>
                    <span class="text-purple-600 font-bold tracking-wider uppercase text-sm mb-1 block">Administration</span>
                    <h2 class="text-4xl font-extrabold text-slate-900 tracking-tight">HOD Dashboard</h2>
                </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 fade-in" style="animation-delay: 0.1s">
                <div class="glass rounded-3xl p-6 flex items-center gap-5"><div class="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-2xl"><i class="ph-fill ph-users"></i></div><h3 class="font-bold text-lg">Total Students: ${totalStudents}</h3></div>
                <div class="glass rounded-3xl p-6 flex items-center gap-5"><div class="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-2xl"><i class="ph-fill ph-rocket-launch"></i></div><h3 class="font-bold text-lg">Active Opps: ${mockDB.opportunities.length}</h3></div>
            </div>
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 fade-in" style="animation-delay: 0.2s">
                <div class="glass rounded-3xl p-7">
                    <h3 class="text-xl font-bold border-b pb-4 mb-5 flex items-center gap-2">
                        <div class="p-2 bg-orange-100 text-orange-600 rounded-lg"><i class="ph-fill ph-megaphone"></i></div> Broadcast Opportunity
                    </h3>
                    <form onsubmit="app.handlePostOpportunity(event)" class="space-y-4">
                        <input type="text" id="opp-title" placeholder="Title" required class="w-full px-4 py-2.5 rounded-xl border outline-none text-sm focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all bg-white/60">
                        <select id="opp-type" class="w-full px-4 py-2.5 rounded-xl border outline-none text-sm focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all bg-white/60">
                            <option value="Hackathon">Hackathon</option><option value="Internship">Internship</option>
                        </select>
                        <div class="flex justify-between items-center">
                            <label class="text-sm font-bold text-slate-700">Description</label>
                            <button type="button" onclick="app.draftOpportunityDesc()" class="text-xs bg-purple-100 hover:bg-purple-200 text-purple-700 px-2 py-1 rounded-md font-bold flex items-center gap-1 transition-colors">✨ AI Draft</button>
                        </div>
                        <textarea id="opp-desc" required rows="3" class="w-full px-4 py-3 rounded-xl border outline-none text-sm focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all bg-white/60"></textarea>
                        <button type="submit" class="w-full bg-slate-900 hover:bg-black text-white py-3 rounded-xl font-bold transition-colors">Publish to All</button>
                    </form>
                </div>
                <div class="glass rounded-3xl p-7">
                    <h3 class="text-xl font-bold border-b pb-4 mb-5 flex items-center gap-2">
                        <div class="p-2 bg-indigo-100 text-indigo-600 rounded-lg"><i class="ph-fill ph-list-dashes"></i></div> Active Board
                    </h3>
                    <div class="space-y-4 overflow-y-auto max-h-[400px]">
                        ${mockDB.opportunities.slice().reverse().map(opp => app.generateOpportunityCard(opp)).join('')}
                    </div>
                </div>
            </div>
            <div class="mt-8 glass rounded-3xl shadow-sm border border-white/80 p-7 fade-in" style="animation-delay: 0.3s">
                <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-200/60 pb-4 mb-5 gap-4">
                    <h3 class="text-xl font-bold flex items-center gap-2 text-slate-800">
                        <div class="p-2 bg-blue-100 text-blue-600 rounded-lg"><i class="ph-fill ph-users-three"></i></div> Student Directory
                    </h3>
                    <div class="relative w-full sm:w-64">
                        <i class="ph-bold ph-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"></i>
                        <input type="text" onkeyup="app.filterStudents('hod-student-list', this.value)" placeholder="Search ID..." class="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-xl outline-none font-medium bg-white/70 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all">
                    </div>
                </div>
                <div class="overflow-x-auto rounded-xl border border-slate-100 bg-white/40">
                    <table class="w-full text-left border-collapse">
                        <tbody id="hod-student-list" class="divide-y divide-slate-100">
                            ${Object.keys(mockDB.students).map(id => `
                            <tr class="hover:bg-white/80 transition-colors">
                                <td class="p-4 text-sm font-bold text-slate-800"><code class="bg-slate-100 px-2 py-1 rounded-md">${id}</code></td>
                                <td class="p-4 text-sm font-medium text-slate-700">${mockDB.students[id].name}</td>
                                <td class="p-4 text-right">
                                    <button onclick="app.showStudentProfile('${id}')" class="text-blue-600 hover:bg-blue-100 bg-blue-50 px-4 py-2 rounded-lg text-sm font-bold transition-colors"><i class="ph-bold ph-eye"></i> View Profile</button>
                                </td>
                            </tr>`).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
            <div id="dashboard-modal-container"></div>
        `;
    },

    // --- Shared Utilities & API ---
    filterStudents: (listId, query) => {
        const rows = document.getElementById(listId)?.getElementsByTagName('tr');
        if (!rows) return;
        const filter = query.toLowerCase();
        for (let row of rows) {
            const idCell = row.getElementsByTagName('td')[0];
            if (idCell) row.style.display = idCell.textContent.toLowerCase().includes(filter) ? "" : "none";
        }
    },

    showStudentProfile: (studentId) => {
        const s = mockDB.students[studentId];
        if (!s) return;
        document.getElementById('dashboard-modal-container').innerHTML = `
            <div class="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-50 flex items-center justify-center p-4 fade-in" id="profile-modal">
                <div class="glass bg-white/90 rounded-[2rem] p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-white">
                    <div class="flex justify-between items-center mb-6 border-b pb-4">
                        <div class="flex items-center gap-4">
                            <div class="w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded-2xl flex items-center justify-center text-2xl shadow-md"><i class="ph-fill ph-user"></i></div>
                            <div>
                                <h3 class="font-extrabold text-2xl">${s.name}</h3>
                                <p class="text-sm text-slate-500 font-bold">${studentId}</p>
                            </div>
                        </div>
                        <button onclick="document.getElementById('profile-modal').remove()" class="text-red-500 hover:bg-red-50 p-2 rounded-full font-bold transition-colors"><i class="ph-bold ph-x text-2xl"></i></button>
                    </div>
                    <h4 class="font-bold mb-3 flex items-center gap-2"><div class="w-2 h-6 bg-yellow-400 rounded-full"></div> Technical Skills</h4>
                    <div class="flex flex-wrap gap-2 mb-6">
                        ${s.skills.map(skill => `<span class="bg-white shadow-sm text-indigo-700 text-sm px-3.5 py-1.5 rounded-xl font-bold border">${skill}</span>`).join('')}
                    </div>
                    <h4 class="font-bold mb-3 flex items-center gap-2"><div class="w-2 h-6 bg-emerald-400 rounded-full"></div> Course Performance</h4>
                    <ul class="space-y-3">
                        ${s.courses.map(c => `
                            <li class="bg-white/60 p-4 rounded-2xl border flex justify-between shadow-sm">
                                <span class="font-bold">${c.name}</span>
                                <span><span class="text-sm mr-4 text-slate-500 font-bold uppercase tracking-wide">${c.status}</span><span class="font-black text-lg ${c.grade.includes('A') ? 'text-emerald-600' : 'text-blue-600'}">${c.grade}</span></span>
                            </li>
                        `).join('')}
                    </ul>
                </div>
            </div>
        `;
    },

    handlePostOpportunity: (e) => {
        e.preventDefault();
        const newOpp = {
            id: Date.now(),
            title: document.getElementById('opp-title').value,
            type: document.getElementById('opp-type').value,
            desc: document.getElementById('opp-desc').value,
            date: new Date().toISOString().split('T')[0],
            postedBy: app.currentUser.name
        };
        mockDB.opportunities.push(newOpp);
        app.showToast('Opportunity posted successfully!', 'success');
        app.loadDashboard(); 
    },

    generateOpportunityCard: (opp) => {
        return `
            <div class="bg-white/80 border rounded-2xl p-5 flex flex-col h-full hover:shadow-lg transition-shadow">
                <div class="flex justify-between items-start mb-3">
                    <span class="text-[10px] font-extrabold uppercase tracking-widest text-indigo-700 bg-indigo-100 px-2.5 py-1 rounded-lg">${opp.type}</span>
                    <span class="text-xs font-bold text-slate-400"><i class="ph-bold ph-calendar-blank"></i> ${opp.date || ''}</span>
                </div>
                <h4 class="font-extrabold text-lg mb-2 leading-tight">${opp.title}</h4>
                <p class="text-sm text-slate-500 mb-5 flex-grow font-medium leading-relaxed">${opp.desc}</p>
                <div class="text-xs font-bold text-slate-400 border-t pt-3 mt-auto"><i class="ph-fill ph-user-circle"></i> Posted by: ${opp.postedBy}</div>
            </div>
        `;
    },

    showToast: (message, type = 'info') => {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = `flex items-center gap-3 bg-slate-800 text-white px-4 py-3 rounded-lg shadow-lg text-sm font-medium fade-in`;
        toast.innerHTML = `<span>${message}</span>`;
        container.appendChild(toast);
        setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 500); }, 3000);
    },

    // --- Gemini API Integrations ---
    callGemini: async (prompt) => {
        const apiKey = ""; // Insert real API key here
        if(!apiKey) return "API Key missing. Please add your Gemini API Key in app.js.";
        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;
        try {
            const response = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }) });
            const data = await response.json();
            return data.candidates[0].content.parts[0].text;
        } catch (error) {
            console.error("API Error", error);
            return "AI unavailable.";
        }
    },

    draftOpportunityDesc: async () => {
        const title = document.getElementById('opp-title').value.trim();
        const type = document.getElementById('opp-type').value;
        if (!title) return app.showToast('Enter a Title first.', 'error');
        app.showToast('✨ Drafting...', 'info');
        const draft = await app.callGemini(`Draft a 2-sentence engaging description for a student opportunity. Title: "${title}", Type: "${type}".`);
        document.getElementById('opp-desc').value = draft;
        app.showToast('✨ Draft completed!', 'success');
    },

    getAiAdvice: async () => {
        const btn = document.getElementById('btn-ai-advice');
        const container = document.getElementById('ai-advice-container');
        btn.innerHTML = '✨ Analyzing...'; btn.disabled = true;
        const s = mockDB.students[app.currentUser.studentId];
        const advice = await app.callGemini(`Student skills: ${s.skills.join(',')}. Suggest one new skill to learn next in 2 sentences.`);
        container.innerHTML = `<strong>✨ AI Suggestion:</strong> <br/> ${advice}`;
        container.classList.remove('hidden');
        btn.innerHTML = '✨ Get AI Skill Advice'; btn.disabled = false;
    }
};

document.addEventListener('DOMContentLoaded', app.init);