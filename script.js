// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Navigation menu functionality
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            // Remove active class from all items
            navItems.forEach(nav => nav.classList.remove('active'));
            // Add active class to clicked item
            this.classList.add('active');
        });
    });

    // Read all notifications button
    const readAllBtn = document.querySelector('.read-all-btn');
    const notificationItems = document.querySelectorAll('.notification-item');
    
    readAllBtn.addEventListener('click', function() {
        notificationItems.forEach(item => {
            item.style.opacity = '0.6';
            item.style.borderLeftColor = '#6c757d';
        });
        
        // Show success message
        showNotification('Все уведомления отмечены как прочитанные', 'success');
    });

    // User dropdown functionality
    const userInfo = document.querySelector('.user-info');
    const chevronIcon = userInfo.querySelector('.fa-chevron-down');
    
    userInfo.addEventListener('click', function() {
        chevronIcon.style.transform = chevronIcon.style.transform === 'rotate(180deg)' 
            ? 'rotate(0deg)' 
            : 'rotate(180deg)';
    });

    // Location selector functionality
    const locationSelector = document.querySelector('.location-selector select');
    
    locationSelector.addEventListener('change', function() {
        showNotification(`Локация изменена на: ${this.value}`, 'info');
    });

    // Notification item click functionality
    notificationItems.forEach(item => {
        item.addEventListener('click', function() {
            this.style.opacity = '0.6';
            this.style.borderLeftColor = '#6c757d';
        });
    });

    // Hero image building labels interaction
    const buildingLabels = document.querySelectorAll('.label');
    
    buildingLabels.forEach(label => {
        label.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
            this.style.background = 'rgba(255, 255, 255, 1)';
            this.style.boxShadow = '0 4px 8px rgba(0,0,0,0.2)';
        });
        
        label.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.background = 'rgba(255, 255, 255, 0.9)';
            this.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
        });
        
        label.addEventListener('click', function() {
            showNotification(`Выбрано здание: ${this.textContent}`, 'info');
        });
    });

    // Welcome message animation
    const welcomeTitle = document.querySelector('.welcome-title');
    welcomeTitle.style.opacity = '0';
    welcomeTitle.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        welcomeTitle.style.transition = 'all 0.8s ease';
        welcomeTitle.style.opacity = '1';
        welcomeTitle.style.transform = 'translateY(0)';
    }, 300);

    // Add loading animation for hero image
    const heroImage = document.querySelector('.hero-image img');
    heroImage.addEventListener('load', function() {
        this.style.opacity = '0';
        this.style.transition = 'opacity 0.5s ease';
        setTimeout(() => {
            this.style.opacity = '1';
        }, 100);
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + N to focus notifications
        if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
            e.preventDefault();
            const notificationsPanel = document.querySelector('.notifications-panel');
            notificationsPanel.scrollIntoView({ behavior: 'smooth' });
        }
        
        // Ctrl/Cmd + H to go home
        if ((e.ctrlKey || e.metaKey) && e.key === 'h') {
            e.preventDefault();
            const homeItem = document.querySelector('.nav-item');
            homeItem.click();
        }
    });

    // Add smooth scrolling for all internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Notification system
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification-toast notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : '#17a2b8'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 1000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (document.body.contains(notification)) {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }
    }, 5000);
}

// Add CSS for notifications
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    .notification-content {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 1rem;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: white;
        font-size: 1.2rem;
        cursor: pointer;
        padding: 0;
        line-height: 1;
    }
    
    .notification-close:hover {
        opacity: 0.8;
    }
`;
document.head.appendChild(notificationStyles);

// Add some sample data updates
setTimeout(() => {
    // Simulate real-time updates
    const badges = document.querySelectorAll('.badge');
    badges.forEach(badge => {
        const currentValue = parseInt(badge.textContent);
        if (currentValue > 0) {
            // Randomly decrease some badges
            if (Math.random() > 0.7) {
                const newValue = Math.max(0, currentValue - Math.floor(Math.random() * 3) - 1);
                badge.textContent = newValue;
                if (newValue === 0) {
                    badge.style.display = 'none';
                }
            }
        }
    });
}, 10000);

// Add hover effects for better UX
document.addEventListener('DOMContentLoaded', function() {
    // Add hover effects to buttons
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-1px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});
