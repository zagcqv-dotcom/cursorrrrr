// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');

    mobileMenu.addEventListener('click', function() {
        mobileMenu.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        const isClickInsideNav = navMenu.contains(event.target) || mobileMenu.contains(event.target);
        
        if (!isClickInsideNav && navMenu.classList.contains('active')) {
            mobileMenu.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = target.offsetTop - headerHeight - 20;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Header Background Change on Scroll
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    const scrollTop = window.pageYOffset;

    if (scrollTop > 100) {
        header.style.background = 'rgba(102, 126, 234, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
        header.style.backdropFilter = 'none';
    }
});

// Download Button Click Handler
document.querySelectorAll('.btn-download').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Get app name from the card
        const appCard = this.closest('.app-card');
        const appName = appCard.querySelector('h3').textContent;
        
        // Show download modal or redirect
        showDownloadModal(appName);
    });
});

// Download Modal Function
function showDownloadModal(appName) {
    // Create modal overlay
    const modalOverlay = document.createElement('div');
    modalOverlay.className = 'modal-overlay';
    modalOverlay.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3><i class="fas fa-download"></i> Download ${appName}</h3>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                <div class="download-info">
                    <p><strong>Important:</strong> This is a demonstration website. No actual downloads are available.</p>
                    <div class="download-steps">
                        <h4>Installation Steps:</h4>
                        <ol>
                            <li>Enable "Unknown Sources" in your Android settings</li>
                            <li>Download the APK file</li>
                            <li>Locate the file in your Downloads folder</li>
                            <li>Tap to install</li>
                            <li>Enjoy the premium features!</li>
                        </ol>
                    </div>
                    <div class="warning">
                        <i class="fas fa-exclamation-triangle"></i>
                        <p>Always scan APK files with antivirus software before installation.</p>
                    </div>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn btn-secondary modal-close">Cancel</button>
                <button class="btn btn-primary" onclick="simulateDownload('${appName}')">
                    <i class="fas fa-download"></i> Start Download
                </button>
            </div>
        </div>
    `;

    // Add modal styles
    const modalStyles = `
        <style>
            .modal-overlay {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.8);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 10000;
                animation: fadeIn 0.3s ease;
            }

            .modal-content {
                background: white;
                border-radius: 15px;
                max-width: 500px;
                width: 90%;
                max-height: 80vh;
                overflow-y: auto;
                animation: slideIn 0.3s ease;
            }

            .modal-header {
                padding: 1.5rem;
                border-bottom: 1px solid #e9ecef;
                display: flex;
                justify-content: space-between;
                align-items: center;
            }

            .modal-header h3 {
                margin: 0;
                color: #333;
                display: flex;
                align-items: center;
                gap: 0.5rem;
            }

            .modal-close {
                background: none;
                border: none;
                font-size: 1.5rem;
                cursor: pointer;
                color: #666;
                padding: 0;
                width: 30px;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
                transition: all 0.3s ease;
            }

            .modal-close:hover {
                background: #f8f9fa;
                color: #333;
            }

            .modal-body {
                padding: 1.5rem;
            }

            .download-info p {
                margin-bottom: 1rem;
                color: #666;
            }

            .download-steps {
                background: #f8f9fa;
                padding: 1rem;
                border-radius: 10px;
                margin: 1rem 0;
            }

            .download-steps h4 {
                margin-bottom: 0.5rem;
                color: #333;
            }

            .download-steps ol {
                margin: 0;
                padding-left: 1.2rem;
            }

            .download-steps li {
                margin-bottom: 0.3rem;
                color: #666;
            }

            .warning {
                background: #fff3cd;
                border: 1px solid #ffeaa7;
                border-radius: 8px;
                padding: 1rem;
                display: flex;
                align-items: flex-start;
                gap: 0.5rem;
                margin-top: 1rem;
            }

            .warning i {
                color: #856404;
                margin-top: 0.2rem;
            }

            .warning p {
                color: #856404;
                margin: 0;
                font-size: 0.9rem;
            }

            .modal-footer {
                padding: 1.5rem;
                border-top: 1px solid #e9ecef;
                display: flex;
                gap: 1rem;
                justify-content: flex-end;
            }

            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }

            @keyframes slideIn {
                from { 
                    opacity: 0;
                    transform: translateY(-50px) scale(0.9);
                }
                to { 
                    opacity: 1;
                    transform: translateY(0) scale(1);
                }
            }
        </style>
    `;

    // Add styles to head if not already added
    if (!document.querySelector('#modal-styles')) {
        const styleElement = document.createElement('div');
        styleElement.id = 'modal-styles';
        styleElement.innerHTML = modalStyles;
        document.head.appendChild(styleElement);
    }

    // Add modal to body
    document.body.appendChild(modalOverlay);

    // Close modal handlers
    modalOverlay.querySelectorAll('.modal-close').forEach(closeBtn => {
        closeBtn.addEventListener('click', () => {
            document.body.removeChild(modalOverlay);
        });
    });

    // Close modal when clicking overlay
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            document.body.removeChild(modalOverlay);
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', function escapeHandler(e) {
        if (e.key === 'Escape') {
            if (document.body.contains(modalOverlay)) {
                document.body.removeChild(modalOverlay);
            }
            document.removeEventListener('keydown', escapeHandler);
        }
    });
}

// Simulate Download Function
function simulateDownload(appName) {
    // Close the modal first
    const modal = document.querySelector('.modal-overlay');
    if (modal) {
        document.body.removeChild(modal);
    }

    // Show download progress
    showDownloadProgress(appName);
}

// Download Progress Function
function showDownloadProgress(appName) {
    const progressOverlay = document.createElement('div');
    progressOverlay.className = 'modal-overlay';
    progressOverlay.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3><i class="fas fa-download"></i> Downloading ${appName}</h3>
            </div>
            <div class="modal-body">
                <div class="progress-container">
                    <div class="progress-bar">
                        <div class="progress-fill" id="progress-fill"></div>
                    </div>
                    <div class="progress-text">
                        <span id="progress-percent">0%</span>
                        <span id="progress-status">Preparing download...</span>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Add progress styles
    const progressStyles = `
        <style>
            .progress-container {
                text-align: center;
            }

            .progress-bar {
                width: 100%;
                height: 20px;
                background: #e9ecef;
                border-radius: 10px;
                overflow: hidden;
                margin-bottom: 1rem;
            }

            .progress-fill {
                height: 100%;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                width: 0%;
                transition: width 0.3s ease;
                border-radius: 10px;
            }

            .progress-text {
                display: flex;
                justify-content: space-between;
                align-items: center;
                color: #666;
                font-size: 0.9rem;
            }

            #progress-percent {
                font-weight: bold;
                color: #333;
            }
        </style>
    `;

    // Add progress styles
    if (!document.querySelector('#progress-styles')) {
        const styleElement = document.createElement('div');
        styleElement.id = 'progress-styles';
        styleElement.innerHTML = progressStyles;
        document.head.appendChild(styleElement);
    }

    document.body.appendChild(progressOverlay);

    // Animate progress
    let progress = 0;
    const progressFill = document.getElementById('progress-fill');
    const progressPercent = document.getElementById('progress-percent');
    const progressStatus = document.getElementById('progress-status');

    const progressInterval = setInterval(() => {
        progress += Math.random() * 15;
        
        if (progress > 100) {
            progress = 100;
            clearInterval(progressInterval);
            
            setTimeout(() => {
                progressStatus.textContent = 'Download complete!';
                setTimeout(() => {
                    document.body.removeChild(progressOverlay);
                    showDownloadComplete(appName);
                }, 1000);
            }, 500);
        }

        progressFill.style.width = progress + '%';
        progressPercent.textContent = Math.round(progress) + '%';

        if (progress < 30) {
            progressStatus.textContent = 'Connecting to server...';
        } else if (progress < 60) {
            progressStatus.textContent = 'Downloading...';
        } else if (progress < 90) {
            progressStatus.textContent = 'Almost done...';
        } else if (progress < 100) {
            progressStatus.textContent = 'Finalizing...';
        }
    }, 200);
}

// Download Complete Function
function showDownloadComplete(appName) {
    const completeOverlay = document.createElement('div');
    completeOverlay.className = 'modal-overlay';
    completeOverlay.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3><i class="fas fa-check-circle" style="color: #28a745;"></i> Download Complete</h3>
            </div>
            <div class="modal-body">
                <div class="complete-message">
                    <p><strong>${appName}</strong> has been downloaded successfully!</p>
                    <p><small>Note: This is a demonstration. No actual file was downloaded.</small></p>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn btn-primary" onclick="closeCompleteModal()">
                    <i class="fas fa-check"></i> OK
                </button>
            </div>
        </div>
    `;

    document.body.appendChild(completeOverlay);

    // Auto close after 3 seconds
    setTimeout(() => {
        if (document.body.contains(completeOverlay)) {
            document.body.removeChild(completeOverlay);
        }
    }, 3000);
}

// Close Complete Modal
function closeCompleteModal() {
    const modal = document.querySelector('.modal-overlay');
    if (modal) {
        document.body.removeChild(modal);
    }
}

// Scroll to Top Button
const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollToTopBtn.className = 'scroll-to-top';
scrollToTopBtn.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border: none;
    cursor: pointer;
    font-size: 1.2rem;
    box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
    transition: all 0.3s ease;
    opacity: 0;
    visibility: hidden;
    z-index: 1000;
`;

document.body.appendChild(scrollToTopBtn);

// Show/Hide Scroll to Top Button
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.style.opacity = '1';
        scrollToTopBtn.style.visibility = 'visible';
    } else {
        scrollToTopBtn.style.opacity = '0';
        scrollToTopBtn.style.visibility = 'hidden';
    }
});

// Scroll to Top Functionality
scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Add hover effect to scroll button
scrollToTopBtn.addEventListener('mouseenter', () => {
    scrollToTopBtn.style.transform = 'translateY(-3px) scale(1.1)';
    scrollToTopBtn.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.4)';
});

scrollToTopBtn.addEventListener('mouseleave', () => {
    scrollToTopBtn.style.transform = 'translateY(0) scale(1)';
    scrollToTopBtn.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.3)';
});

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
        }
    });
}, observerOptions);

// Observe all cards
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.app-card, .feature-card');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        observer.observe(card);
    });
});

// Search Functionality (for future enhancement)
function initializeSearch() {
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = 'Search apps and games...';
    searchInput.className = 'search-input';
    
    // Add search functionality here if needed
}

// Console welcome message
console.log(`
🚀 ModAPK Hub Website Loaded Successfully!
📱 This is a demonstration website for educational purposes.
⚠️  No actual APK downloads are provided.
🔧 Built with HTML, CSS, and JavaScript.
`);

// Performance monitoring
window.addEventListener('load', () => {
    const loadTime = performance.now();
    console.log(`⚡ Page loaded in ${Math.round(loadTime)}ms`);
});