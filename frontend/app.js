const chatWindow = document.getElementById('chat-window');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');
const clearBtn = document.getElementById('clear-btn');
const topDownloadBtn = document.getElementById('top-download-btn');
const categoryPopup = document.getElementById('category-popup');

const API_URL = 'http://localhost:8000/generate-tests';

// State management
let currentTestSuite = null;
let savedSuites = {
    Sanity: [],
    Regression: [],
    Feature: []
};

const clearStatus = document.getElementById('clear-status');

// Initial Greeting on Load
window.addEventListener('DOMContentLoaded', () => {
    const hour = new Date().getHours();
    let greeting = "Good Morning";
    if (hour >= 12 && hour < 17) greeting = "Good Afternoon";
    else if (hour >= 17) greeting = "Good Evening";

    const initialMsg = `Hello Buddy! 😊 ${greeting}. Please provide your requirement.`;
    appendMessage('bot', initialMsg);
});

// Adjust textarea
userInput.addEventListener('input', function () {
    this.style.height = '60px';
    this.style.height = (this.scrollHeight) + 'px';
    clearStatus.textContent = ''; // Clear status on interaction
});

// Clear Chat
clearBtn.addEventListener('click', () => {
    chatWindow.innerHTML = '';
    const hour = new Date().getHours();
    let greeting = "Good Morning";
    if (hour >= 12 && hour < 17) greeting = "Good Afternoon";
    else if (hour >= 17) greeting = "Good Evening";

    appendMessage('bot', `Hello Buddy! 😊 ${greeting}. Please provide your requirement.`);
    clearStatus.textContent = '🧹 Chat and items cleared successfully';
    userInput.value = '';
    userInput.style.height = '60px';
    currentTestSuite = null;

    setTimeout(() => { clearStatus.textContent = ''; }, 5000);
});

// Generate Logic
sendBtn.addEventListener('click', async () => {
    const text = userInput.value.trim();
    if (!text) return;

    appendMessage('user', text);
    userInput.value = '';
    userInput.style.height = '60px';

    const loadingMsg = appendMessage('bot', '');
    loadingMsg.innerHTML = '<span class="loading-dots">🤖 Thinking testcases</span>';

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ user_input: text })
        });

        if (!response.ok) throw new Error('Backend failed');

        const data = await response.json();
        loadingMsg.remove();
        currentTestSuite = data;
        renderTestSuite(data, true); // true = show approval prompt
    } catch (err) {
        loadingMsg.innerHTML = '❌ <strong>Error:</strong> Could not connect to AI Studio.';
    }
});

function appendMessage(sender, text) {
    const div = document.createElement('div');
    div.className = `message ${sender}-message`;
    div.textContent = text;
    chatWindow.appendChild(div);
    chatWindow.scrollTop = chatWindow.scrollHeight;
    return div;
}

function renderTestSuite(suite, showApproval = false) {
    const container = document.createElement('div');
    container.className = 'message bot-message';
    container.style.maxWidth = '100%';

    let html = `
        <div class="test-suite-header">
            <span class="suite-title">📋 ${suite.test_suite_name}</span>
        </div>
    `;

    suite.test_cases.forEach(tc => {
        const priorityClass = `priority-${tc.priority.toLowerCase()}`;
        html += `
            <div class="test-case-card">
                <div class="tc-header">
                    <span class="tc-id">${tc.id}</span>
                    <span class="tc-priority ${priorityClass}">${tc.priority}</span>
                </div>
                <span class="tc-title">${tc.title}</span>
                <div class="tc-details">
                    <div class="detail-item"><strong>Steps</strong><ul class="tc-steps">${tc.steps.map(s => `<li>${s}</li>`).join('')}</ul></div>
                    <div class="detail-item"><strong>Expected</strong><span style="color:var(--success)">${tc.expected_result}</span></div>
                </div>
            </div>
        `;
    });

    if (showApproval) {
        html += `
            <div class="approval-box" style="margin-top:24px; padding-top:24px; border-top: 1px dashed var(--glass-border); text-align:center;">
                <p style="margin-bottom:16px;"><strong>✨ Quality Check: Does this look good?</strong></p>
                <div class="modal-btns" style="justify-content: center;">
                    <button onclick="approveSuite()" style="background:var(--success); color:white; border:none; padding:10px 20px; border-radius:12px; cursor:pointer;">👍 Approve & Export</button>
                    <button onclick="this.parentElement.parentElement.remove()" style="background:rgba(248,81,73,0.1); color:var(--danger); border:1px solid var(--danger); padding:10px 20px; border-radius:12px; cursor:pointer;">👎 Discard</button>
                </div>
            </div>
        `;
    }

    container.innerHTML = html;
    chatWindow.appendChild(container);
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

// Approval Workflow
window.approveSuite = () => {
    categoryPopup.style.display = 'flex';
};

window.confirmMove = async (category) => {
    if (!currentTestSuite) return;

    try {
        const response = await fetch('http://localhost:8000/save-suite', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                category: category,
                suite: currentTestSuite
            })
        });

        if (!response.ok) throw new Error('Save failed');

        savedSuites[category].push(currentTestSuite);
        updateSidebarCount(category);

        categoryPopup.style.display = 'none';
        appendMessage('bot', `✅ Test suite physically moved to: /exports/${category}/ folder.`);
        currentTestSuite = null;

        // Auto-remove approval box from chat
        const boxes = document.querySelectorAll('.approval-box');
        boxes.forEach(b => b.remove());
    } catch (err) {
        alert('❌ Failed to save to physical folder. Check if backend is running.');
    }
};

function updateSidebarCount(cat) {
    document.getElementById(`count-${cat}`).textContent = savedSuites[cat].length;
}

window.viewCategory = (cat) => {
    if (savedSuites[cat].length === 0) {
        appendMessage('bot', `📂 The ${cat} folder is currently empty.`);
        return;
    }
    appendMessage('bot', `📂 Opening ${cat} folder... Found ${savedSuites[cat].length} suites.`);
    savedSuites[cat].forEach(suite => renderTestSuite(suite, false));
};

// Global Download All
topDownloadBtn.addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(savedSuites, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `AI_Studio_All_Export.json`;
    a.click();
    URL.revokeObjectURL(url);
});
