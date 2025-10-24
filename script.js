// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking a nav link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Project Data
const projects = [
    {
        title: 'Project 1',
        description: 'Description of project 1. Highlight key features and technologies used.',
        technologies: ['HTML', 'CSS', 'JavaScript']
    },
    {
        title: 'Project 2',
        description: 'Description of project 2. Showcase your problem-solving abilities.',
        technologies: ['React', 'Node.js', 'MongoDB']
    },
    // Add more projects as needed
];

// Dynamically load projects
const projectsGrid = document.querySelector('.projects-grid');

projects.forEach(project => {
    const projectCard = document.createElement('div');
    projectCard.className = 'project-card';
    projectCard.innerHTML = `
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <div class="technologies">
            ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
        </div>
    `;
    projectsGrid.appendChild(projectCard);
});

// Form Validation and Submission
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    
    if (!name || !email || !message) {
        alert('Please fill in all fields');
        return;
    }
    
    if (!isValidEmail(email)) {
        alert('Please enter a valid email address');
        return;
    }
    
    // Here you would typically send the form data to a server
    alert('Thank you for your message! I will get back to you soon.');
    contactForm.reset();
});

// Email validation helper function
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
});

// Add scroll-based animations
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, { threshold: 0.1 });

// Portfolio Download Functionality
const downloadButton = document.getElementById('downloadPortfolio');

downloadButton.addEventListener('click', async () => {
    // Show loading state
    downloadButton.classList.add('loading');
    
    try {
        // Create a list of files to include in the ZIP
        const files = [
            'index.html',
            'styles.css',
            'script.js',
            'image.png',
            'images/profile.jpg',
            'images/profile.svg'
        ];

        // Create a new JSZip instance
        const zip = new JSZip();

        // Add files to the ZIP
        for (const file of files) {
            try {
                const response = await fetch(file);
                const content = await response.blob();
                zip.file(file, content);
            } catch (error) {
                console.error(`Error adding ${file} to ZIP:`, error);
            }
        }

        // Generate the ZIP file
        const zipContent = await zip.generateAsync({ type: 'blob' });

        // Create download link and trigger download
        const downloadUrl = URL.createObjectURL(zipContent);
        const link = document.createElement('a');
        link.href = downloadUrl;
        link.download = 'portfolio-mahalaxmi.zip';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(downloadUrl);

        // Show success message
        alert('Portfolio downloaded successfully!');
    } catch (error) {
        console.error('Error creating ZIP file:', error);
        alert('Sorry, there was an error downloading the portfolio. Please try again.');
    } finally {
        // Remove loading state
        downloadButton.classList.remove('loading');
    }
});

// Observe all sections for scroll animations
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});