document.addEventListener('DOMContentLoaded', function() {
    const actionBtn = document.getElementById('actionBtn');
    let clickCount = 0;

    // Sidebar functionality
    const sidebar = document.getElementById('sidebar');
    const sidebarToggle = document.getElementById('sidebarToggle');
    const closeSidebar = document.getElementById('closeSidebar');
    const container = document.querySelector('.container');
    const sidebarItems = document.querySelectorAll('.sidebar-item');

    // Toggle sidebar
    sidebarToggle.addEventListener('click', function() {
        sidebar.classList.toggle('active');
        container.classList.toggle('shifted');
    });

    // Close sidebar
    closeSidebar.addEventListener('click', function() {
        sidebar.classList.remove('active');
        container.classList.remove('shifted');
    });

    // Handle sidebar menu actions
    sidebarItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const action = this.getAttribute('data-action');

            // Close sidebar on mobile
            if (window.innerWidth <= 768) {
                sidebar.classList.remove('active');
                container.classList.remove('shifted');
            }

            handleMenuAction(action);
        });
    });

    function handleMenuAction(action) {
        const actionMessages = {
            home: 'Welcome back to Home!',
            dashboard: 'Opening Dashboard...',
            profile: 'Loading your Profile...',
            settings: 'Opening Settings...',
            notifications: 'You have 3 new notifications!',
            messages: 'You have 5 unread messages!',
            help: 'Opening Help Center...',
            logout: 'Logging out... See you soon!'
        };

        showNotification(actionMessages[action] || 'Action performed!');

        // Add visual feedback to clicked item
        sidebarItems.forEach(item => {
            if (item.getAttribute('data-action') === action) {
                item.style.background = '#f0f4ff';
                setTimeout(() => {
                    item.style.background = '';
                }, 500);
            }
        });
    }

    // Close sidebar when clicking outside
    document.addEventListener('click', function(e) {
        if (sidebar.classList.contains('active')) {
            if (!sidebar.contains(e.target) && !sidebarToggle.contains(e.target)) {
                sidebar.classList.remove('active');
                container.classList.remove('shifted');
            }
        }
    });

    actionBtn.addEventListener('click', function() {
        clickCount++;

        const messages = [
            'Hello! You clicked the button!',
            'You clicked again! Nice!',
            'Keep going!',
            'You really like this button!',
            `Wow! ${clickCount} clicks!`
        ];

        const message = clickCount < 5 ? messages[clickCount - 1] : messages[4];

        showNotification(message);

        animateButton(this);
    });

    function showNotification(message) {
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 15px 25px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            animation: slideIn 0.3s ease-out;
            z-index: 1000;
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    function animateButton(button) {
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = 'scale(1)';
        }, 100);
    }

    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach((card, index) => {
        card.addEventListener('click', function() {
            const featureMessages = [
                'Feature 1: Build amazing things!',
                'Feature 2: Easy to customize!',
                'Feature 3: Ready for production!'
            ];

            showNotification(featureMessages[index] || 'Feature selected!');
        });
    });

    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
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
                transform: translateX(100%);
                opacity: 0;
            }
        }

        .feature-card {
            cursor: pointer;
        }
    `;
    document.head.appendChild(style);

    console.log('App initialized successfully!');
});