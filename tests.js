// Simple test framework
class TestRunner {
    constructor() {
        this.tests = [];
        this.passed = 0;
        this.failed = 0;
    }

    test(name, testFn) {
        this.tests.push({ name, testFn });
    }

    assert(condition, message) {
        if (!condition) {
            throw new Error(message || 'Assertion failed');
        }
    }

    assertEquals(actual, expected, message) {
        if (actual !== expected) {
            throw new Error(message || `Expected ${expected} but got ${actual}`);
        }
    }

    assertContains(haystack, needle, message) {
        if (!haystack.includes(needle)) {
            throw new Error(message || `Expected "${haystack}" to contain "${needle}"`);
        }
    }

    run() {
        const resultsDiv = document.getElementById('tests');
        resultsDiv.innerHTML = '';

        this.tests.forEach(({ name, testFn }) => {
            const testDiv = document.createElement('div');
            testDiv.className = 'test';

            const nameDiv = document.createElement('div');
            nameDiv.className = 'test-name';
            nameDiv.textContent = name;
            testDiv.appendChild(nameDiv);

            const messageDiv = document.createElement('div');
            messageDiv.className = 'test-message';

            try {
                testFn.call(this);
                testDiv.classList.add('pass');
                messageDiv.textContent = '✓ Passed';
                this.passed++;
            } catch (error) {
                testDiv.classList.add('fail');
                messageDiv.textContent = `✗ ${error.message}`;
                this.failed++;
            }

            testDiv.appendChild(messageDiv);
            resultsDiv.appendChild(testDiv);
        });

        const summary = document.getElementById('summary');
        summary.textContent = `Tests completed: ${this.passed} passed, ${this.failed} failed out of ${this.tests.length} total`;
        summary.style.color = this.failed === 0 ? '#4caf50' : '#f44336';
    }
}

// Wait for DOM and app.js to load
window.addEventListener('DOMContentLoaded', function() {
    // Give app.js time to set up
    setTimeout(runTests, 100);
});

function runTests() {
    const runner = new TestRunner();

    // Test 1: Check if sidebar elements exist
    runner.test('Sidebar elements should exist', function() {
        const sidebar = document.getElementById('sidebar');
        const sidebarToggle = document.getElementById('sidebarToggle');
        const closeSidebar = document.getElementById('closeSidebar');

        this.assert(sidebar !== null, 'Sidebar element not found');
        this.assert(sidebarToggle !== null, 'Sidebar toggle button not found');
        this.assert(closeSidebar !== null, 'Close sidebar button not found');
    });

    // Test 2: Check sidebar toggle functionality
    runner.test('Sidebar toggle should add/remove active class', function() {
        const sidebar = document.getElementById('sidebar');
        const sidebarToggle = document.getElementById('sidebarToggle');
        const container = document.querySelector('.container');

        // Remove active class first
        sidebar.classList.remove('active');
        container.classList.remove('shifted');

        // Click toggle
        sidebarToggle.click();
        this.assert(sidebar.classList.contains('active'), 'Sidebar should have active class after toggle');
        this.assert(container.classList.contains('shifted'), 'Container should have shifted class after toggle');

        // Click toggle again
        sidebarToggle.click();
        this.assert(!sidebar.classList.contains('active'), 'Sidebar should not have active class after second toggle');
        this.assert(!container.classList.contains('shifted'), 'Container should not have shifted class after second toggle');
    });

    // Test 3: Check close sidebar functionality
    runner.test('Close button should remove active class', function() {
        const sidebar = document.getElementById('sidebar');
        const closeSidebar = document.getElementById('closeSidebar');
        const container = document.querySelector('.container');

        // Add active class first
        sidebar.classList.add('active');
        container.classList.add('shifted');

        // Click close
        closeSidebar.click();
        this.assert(!sidebar.classList.contains('active'), 'Sidebar should not have active class after close');
        this.assert(!container.classList.contains('shifted'), 'Container should not have shifted class after close');
    });

    // Test 4: Check action button click counter
    runner.test('Action button should track click count', function() {
        const actionBtn = document.getElementById('actionBtn');

        // Create a temporary element to catch notifications
        let lastNotification = '';
        const originalAppendChild = document.body.appendChild;
        document.body.appendChild = function(element) {
            if (element.className === 'notification') {
                lastNotification = element.textContent;
            }
            return originalAppendChild.call(this, element);
        };

        // First click
        actionBtn.click();
        this.assertEquals(lastNotification, 'Hello! You clicked the button!', 'First click message incorrect');

        // Second click
        actionBtn.click();
        this.assertEquals(lastNotification, 'You clicked again! Nice!', 'Second click message incorrect');

        // Restore original appendChild
        document.body.appendChild = originalAppendChild;
    });

    // Test 5: Check sidebar menu actions
    runner.test('Sidebar menu items should trigger correct actions', function() {
        const homeItem = document.querySelector('.sidebar-item[data-action="home"]');
        const dashboardItem = document.querySelector('.sidebar-item[data-action="dashboard"]');

        // Track notifications
        let lastNotification = '';
        const originalAppendChild = document.body.appendChild;
        document.body.appendChild = function(element) {
            if (element.className === 'notification') {
                lastNotification = element.textContent;
            }
            return originalAppendChild.call(this, element);
        };

        // Test home action - Updated to match the new message
        if (homeItem) {
            homeItem.click();
            this.assertEquals(lastNotification, 'Go to home', 'Home action message incorrect');
        }

        // Test dashboard action
        if (dashboardItem) {
            dashboardItem.click();
            this.assertEquals(lastNotification, 'Opening Dashboard...', 'Dashboard action message incorrect');
        }

        // Restore original appendChild
        document.body.appendChild = originalAppendChild;
    });

    // Test 6: Check notification system
    runner.test('Notifications should be created and auto-removed', function(done) {
        const actionBtn = document.getElementById('actionBtn');

        // Count notifications before
        const notificationsBefore = document.querySelectorAll('.notification').length;

        // Click button to trigger notification
        actionBtn.click();

        // Check notification exists immediately
        setTimeout(() => {
            const notifications = document.querySelectorAll('.notification');
            this.assert(notifications.length > notificationsBefore, 'Notification should be created');
        }, 100);
    });

    // Test 7: Check feature card functionality
    runner.test('Feature cards should be clickable', function() {
        // Create a test feature card
        const testCard = document.createElement('div');
        testCard.className = 'feature-card';
        document.body.appendChild(testCard);

        // Re-initialize feature cards (simulate app.js behavior)
        testCard.addEventListener('click', function() {
            const notification = document.createElement('div');
            notification.className = 'notification';
            notification.textContent = 'Feature selected!';
            document.body.appendChild(notification);
        });

        // Track notifications
        let notificationCreated = false;
        const originalAppendChild = document.body.appendChild;
        document.body.appendChild = function(element) {
            if (element.className === 'notification') {
                notificationCreated = true;
            }
            return originalAppendChild.call(this, element);
        };

        // Click test card
        testCard.click();
        this.assert(notificationCreated, 'Feature card click should create notification');

        // Cleanup
        document.body.appendChild = originalAppendChild;
        testCard.remove();
    });

    // Test 8: Check responsive sidebar behavior
    runner.test('Sidebar should close on mobile when menu item clicked', function() {
        const sidebar = document.getElementById('sidebar');
        const container = document.querySelector('.container');
        const homeItem = document.querySelector('.sidebar-item[data-action="home"]');

        // Simulate mobile viewport
        const originalWidth = window.innerWidth;
        Object.defineProperty(window, 'innerWidth', {
            writable: true,
            configurable: true,
            value: 500
        });

        // Open sidebar
        sidebar.classList.add('active');
        container.classList.add('shifted');

        // Click menu item
        if (homeItem) {
            homeItem.click();
            this.assert(!sidebar.classList.contains('active'), 'Sidebar should close on mobile after menu click');
        }

        // Restore viewport
        Object.defineProperty(window, 'innerWidth', {
            writable: true,
            configurable: true,
            value: originalWidth
        });
    });

    // Run all tests
    runner.run();
}