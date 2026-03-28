// js/db.js
const mockDB = {
    users: {
        '24pa1a05d7': { username: '24pa1a05d7', password: 'pass', role: 'student', name: 'Gandhi', studentId: '24pa1a05d7' },
        '24pa1a05e1': { username: '24pa1a05e1', password: 'pass', role: 'student', name: 'Nandu', studentId: '24pa1a05e1' },
        '24pa1a05e6': { username: '24pa1a05e1', password: 'pass', role: 'student', name: 'Gandhi', studentId: '24pa1a05e2' },
        'teacher1': { username: 'teacher1', password: 'pass', role: 'teacher', name: 'Prof. Hemanth Reddy', dept: 'Computer Science' },
        'hod1':     { username: 'hod1',     password: 'pass', role: 'hod',     name: 'Dr. Sekhar', dept: 'Computer Science' }
    },
    students: {
            '24pa1a05d7': {
            name: 'Gandhi',
            skills: ['HTML', 'CSS','Mern Stack','JavaScript', 'React', 'Java'],
            courses: [
                { name: 'Data Structures', status: 'Enrolled', grade: 'A' },
                { name: 'Web Engineering', status: 'Completed', grade: 'A+' }
            ]
        },
        '24pa1a05e1': {
            name: 'Nandu',
            skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Java'],
            courses: [
                { name: 'Data Structures', status: 'Enrolled', grade: 'A' },
                { name: 'Web Engineering', status: 'Completed', grade: 'A+' }
            ]
        },
        '24pa1a05e2': {
            name: 'Tirumala',
            skills: ['Python', 'Machine Learning'],
            courses: [
                { name: 'Data Structures', status: 'Enrolled', grade: 'B' },
                { name: 'Artificial Intelligence', status: 'Enrolled', grade: 'Pending' }
            ]
        }
    },
    opportunities: [
        { id: 1, title: 'Global Code Hackathon 2026', type: 'Hackathon', desc: 'A 48-hour online hackathon focusing on AI solutions for climate change.', postedBy: 'Prof. Williams', date: '2026-04-15' },
        { id: 2, title: 'Summer Software Engineering Internship', type: 'Internship', desc: '3-month paid internship at TechCorp. Requires strong JS skills.', postedBy: 'Dr. Robert', date: '2026-05-01' }
    ]
};  