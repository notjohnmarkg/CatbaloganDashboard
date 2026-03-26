const output = document.getElementById('output');

document.getElementById('viewAnnouncements').addEventListener('click', () => {
    output.textContent = '📢 Latest Announcement: Public Consultation on City Budget this Friday at City Hall.';
});

document.getElementById('submitFeedback').addEventListener('click', () => {
    output.textContent = '📝 Feedback Form: Thank you for your suggestion! (Simulated Frontend Submission)';
});

document.getElementById('viewStats').addEventListener('click', () => {
    output.textContent = '📊 City Stats: 120 Complaints Resolved | 50 Public Projects Completed | 300 Citizens Engaged';
});

document.getElementById('contactOfficials').addEventListener('click', () => {
    output.textContent = '✉️ Contact Info: mayor@catbalogan.gov.ph | hotline: (055) 123-4567';
});