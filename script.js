
// EmpManager - Interactive JavaScript

document.addEventListener('DOMContentLoaded', function() {
    
    // ============ TAB FUNCTIONALITY ============
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    if (tabButtons.length > 0) {
        tabButtons.forEach(button => {
            button.addEventListener('click', function() {
                const tabId = this.getAttribute('onclick').match(/'([^']+)'/)[1];
                
                // Remove active class from all tabs
                tabButtons.forEach(btn => btn.classList.remove('active'));
                tabContents.forEach(content => content.classList.remove('active'));
                
                // Add active class to clicked tab
                this.classList.add('active');
                document.getElementById(tabId).classList.add('active');
            });
        });
    }

    // ============ REWARD FILTERING ============
    const filterButtons = document.querySelectorAll('.filter-btn');
    const rewardCards = document.querySelectorAll('.reward-card');

    if (filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                const category = this.getAttribute('onclick').match(/'([^']+)'/)[1];
                
                // Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                
                // Filter reward cards
                rewardCards.forEach(card => {
                    if (category === 'all' || card.getAttribute('data-category') === category) {
                        card.style.display = 'block';
                        setTimeout(() => {
                            card.style.opacity = '1';
                        }, 10);
                    } else {
                        card.style.opacity = '0';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }

    // ============ REDEEM BUTTON FUNCTIONALITY ============
    const redeemButtons = document.querySelectorAll('.btn-redeem');
    
    redeemButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const rewardCard = this.closest('.reward-card');
            const rewardName = rewardCard.querySelector('h3').textContent;
            const costText = rewardCard.querySelector('.cost-value').textContent;
            const cost = parseInt(costText);
            
            // Show confirmation
            if (confirm(`Are you sure you want to redeem "${rewardName}" for ${costText}?`)) {
                // Simulate redemption
                this.textContent = '✓ Redeemed!';
                this.style.backgroundColor = '#16a34a';
                this.disabled = true;
                
                // Show success message
                showNotification(`Successfully redeemed "${rewardName}"!`, 'success');
                
                // Reset after 3 seconds
                setTimeout(() => {
                    this.textContent = 'Redeem Now';
                    this.style.backgroundColor = '';
                    this.disabled = false;
                }, 3000);
            }
        });
    });

    // ============ EDIT PROFILE BUTTON ============
    const editButtons = document.querySelectorAll('.btn-secondary');
    
    editButtons.forEach(button => {
        if (button.textContent.includes('Edit Profile')) {
            button.addEventListener('click', function() {
                showNotification('Edit Profile feature coming soon!', 'info');
            });
        }
    });

    // ============ QUICK ACTION BUTTONS ============
    const actionButtons = document.querySelectorAll('.actions-section button');
    
    actionButtons.forEach(button => {
        button.addEventListener('click', function() {
            const action = this.textContent;
            showNotification(`${action} - Feature coming soon!`, 'info');
        });
    });

    // ============ SMOOTH SCROLL ============
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            // If it's an external page link, allow normal navigation
            if (!href.endsWith('.html') && !href.startsWith('http')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const target = document.getElementById(targetId);
                
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });

    // ============ NOTIFICATION SYSTEM ============
    function showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // Add styles dynamically
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 1.5rem;
            background-color: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
            color: white;
            border-radius: 0.5rem;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            z-index: 10000;
            animation: slideIn 0.3s ease-out;
            font-weight: 500;
        `;
        
        document.body.appendChild(notification);
        
        // Auto-remove notification after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }

    // ============ ADD ANIMATIONS ============
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }

        .reward-card {
            transition: opacity 0.3s ease;
        }
    `;
    document.head.appendChild(style);

    // ============ DYNAMIC PAGE TITLE UPDATE ============
    const pageTitle = document.querySelector('h1');
    if (pageTitle) {
        console.log('EmpManager loaded:', pageTitle.textContent);
    }

    // ============ LOCAL STORAGE - SAVE USER PREFERENCES ============
    function saveUserPreference(key, value) {
        localStorage.setItem(`empmanager_${key}`, value);
    }

    function getUserPreference(key) {
        return localStorage.getItem(`empmanager_${key}`);
    }

    // Save active tab preference
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const pageName = document.title.split('-')[0].trim();
            saveUserPreference(`last_tab_${pageName}`, this.textContent);
        });
    });

    // ============ FORM VALIDATION (if needed) ============
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            showNotification('Form submitted successfully!', 'success');
            // Add actual form submission logic here
        });
    });

    console.log('✅ EmpManager JavaScript initialized successfully!');
});

// ============ HELPER FUNCTIONS FOR TAB & FILTER ============
function showTab(tabName) {
    const tabs = document.querySelectorAll('.tab-content');
    const buttons = document.querySelectorAll('.tab-btn');
    
    tabs.forEach(tab => {
        tab.classList.remove('active');
    });
    
    buttons.forEach(btn => {
        btn.classList.remove('active');
    });
    
    const activeTab = document.getElementById(tabName);
    if (activeTab) {
        activeTab.classList.add('active');
    }
    
    // Make corresponding button active
    const activeButton = Array.from(buttons).find(btn => 
        btn.textContent.toLowerCase().includes(tabName)
    );
    if (activeButton) {
        activeButton.classList.add('active');
    }
}

function filterRewards(category) {
    const cards = document.querySelectorAll('.reward-card');
    const buttons = document.querySelectorAll('.filter-btn');
    
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    cards.forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}