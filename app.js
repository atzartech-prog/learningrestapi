// Seed Data for our Mock Database
const DEFAULT_USERS = [
  { id: 1, name: "Alice Smith", email: "alice@example.com", role: "Admin" },
  { id: 2, name: "Bob Jones", email: "bob@example.com", role: "Editor" },
  { id: 3, name: "Charlie Brown", email: "charlie@example.com", role: "Viewer" }
];

// Initialize DB in localStorage
function initDB() {
  if (!localStorage.getItem('rest_users_db')) {
    localStorage.setItem('rest_users_db', JSON.stringify(DEFAULT_USERS));
  }
}

function getDB() {
  initDB();
  return JSON.parse(localStorage.getItem('rest_users_db'));
}

function saveDB(db) {
  localStorage.setItem('rest_users_db', JSON.stringify(db));
}

function resetDB() {
  localStorage.setItem('rest_users_db', JSON.stringify(DEFAULT_USERS));
  renderDBVisualizer();
}

// JSON syntax highlighter for beautiful response formatting
function syntaxHighlightJSON(json) {
  if (typeof json !== 'string') {
    json = JSON.stringify(json, null, 2);
  }
  json = json.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return json.replace(/("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?)/g, function (match) {
    let cls = 'json-number';
    if (/^"/.test(match)) {
      if (/:$/.test(match)) {
        cls = 'json-key';
      } else {
        cls = 'json-string';
      }
    } else if (/true|false/.test(match)) {
      cls = 'json-boolean';
    } else if (/null/.test(match)) {
      cls = 'json-null';
    }
    return `<span class="${cls}">${match}</span>`;
  });
}

// Render the Database State Visualizer in the UI
function renderDBVisualizer() {
  const dbContainer = document.getElementById('db-visualizer');
  const db = getDB();
  
  if (!dbContainer) return;
  
  if (db.length === 0) {
    dbContainer.innerHTML = `
      <div class="placeholder-container" style="padding: 20px 0;">
        <i class="fa-solid fa-folder-open" style="font-size: 2rem;"></i>
        <p>Database is empty. Send a POST request to add users.</p>
      </div>
    `;
    return;
  }
  
  // Maintain a cache of rendered IDs to identify changes
  dbContainer.innerHTML = db.map(user => `
    <div class="db-item" id="db-user-${user.id}">
      <div class="db-item-details">
        <span class="db-item-id-badge">ID: ${user.id}</span>
        <span class="db-item-name">${escapeHTML(user.name)}</span>
        <span class="db-item-meta"><i class="fa-regular fa-envelope"></i> ${escapeHTML(user.email)}</span>
      </div>
      <div class="db-item-actions">
        <span class="db-item-role">${escapeHTML(user.role || 'User')}</span>
      </div>
    </div>
  `).join('');
}

// Simple HTML escaping helper to prevent XSS in mock viewer
function escapeHTML(str) {
  return str.replace(/[&<>'"]/g, 
    tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag)
  );
}

// Highlight the modified DB items in the UI for visual feedback
function highlightDBItemChange(id, action) {
  const element = document.getElementById(`db-user-${id}`);
  if (!element) return;
  
  if (action === 'updated') {
    element.classList.add('updated');
    setTimeout(() => element.classList.remove('updated'), 1000);
  } else if (action === 'deleted') {
    element.classList.add('deleted');
    // Keep it styled as deleted briefly before database re-render finishes
  }
}

// APP CONFIGURATION & ROUTER SIMULATION
document.addEventListener('DOMContentLoaded', () => {
  // Navigation tabs
  const navBtns = document.querySelectorAll('.nav-btn');
  const tabContents = document.querySelectorAll('.tab-content');
  
  navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-target');
      
      navBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(t => t.classList.remove('active'));
      
      btn.classList.add('active');
      document.getElementById(target).classList.add('active');
    });
  });

  // Guide Section Navigation
  const guideLinks = document.querySelectorAll('.guide-nav li');
  const guideSections = document.querySelectorAll('.guide-section');

  guideLinks.forEach(link => {
    link.addEventListener('click', () => {
      const target = link.getAttribute('data-guide-section');
      
      guideLinks.forEach(l => l.classList.remove('active'));
      guideSections.forEach(s => s.classList.remove('active'));
      
      link.classList.add('active');
      document.getElementById(target).classList.add('active');
    });
  });

  // Database Initialization
  initDB();
  renderDBVisualizer();
  
  const resetDbBtn = document.getElementById('reset-db-btn');
  if (resetDbBtn) {
    resetDbBtn.addEventListener('click', () => {
      if (confirm('Are you sure you want to reset the mock database?')) {
        resetDB();
      }
    });
  }

  // Request Builder Tabs
  const reqTabBtns = document.querySelectorAll('.req-tab-btn');
  const reqTabPanes = document.querySelectorAll('.tab-panes .tab-pane');
  
  reqTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tab');
      reqTabBtns.forEach(b => b.classList.remove('active'));
      reqTabPanes.forEach(p => p.classList.remove('active'));
      
      btn.classList.add('active');
      document.getElementById(target).classList.add('active');
    });
  });

  // Response Header Toggle
  const toggleHeaders = document.getElementById('toggle-headers');
  const responseHeaders = document.getElementById('response-headers');
  if (toggleHeaders && responseHeaders) {
    toggleHeaders.addEventListener('click', () => {
      toggleHeaders.classList.toggle('collapsed');
      responseHeaders.classList.toggle('collapsed');
    });
  }

  // Preset request loads
  const presetBtns = document.querySelectorAll('.btn-preset');
  const methodSelect = document.getElementById('method-select');
  const urlInput = document.getElementById('url-input');
  const bodyTextarea = document.getElementById('body-json');
  
  presetBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const method = btn.getAttribute('data-method');
      const url = btn.getAttribute('data-url');
      const presetType = btn.getAttribute('data-preset');
      
      methodSelect.value = method;
      urlInput.value = url;
      
      // Update select color styling based on method
      methodSelect.className = 'form-control ' + `opt-${method.toLowerCase()}`;
      
      // Set appropriate body text based on preset
      if (presetType === 'post-user') {
        bodyTextarea.value = JSON.stringify({
          name: "Diana Prince",
          email: "diana@example.com",
          role: "Manager"
        }, null, 2);
        // Switch to body tab automatically
        document.querySelector('.req-tab-btn[data-tab="tab-body"]').click();
      } else if (presetType === 'put-user') {
        bodyTextarea.value = JSON.stringify({
          name: "Alice Smith (Updated)",
          email: "alice_updated@example.com",
          role: "Super Admin"
        }, null, 2);
        document.querySelector('.req-tab-btn[data-tab="tab-body"]').click();
      } else {
        // Clear body or set basic structure
        bodyTextarea.value = "{\n  \"name\": \"Jane Doe\",\n  \"email\": \"jane@example.com\",\n  \"role\": \"Developer\"\n}";
        // Switch back to headers tab
        document.querySelector('.req-tab-btn[data-tab="tab-headers"]').click();
      }
      
      // Clear previous validation error
      document.getElementById('json-error').textContent = '';
      bodyTextarea.classList.remove('is-invalid');
    });
  });

  // Validate JSON Body Real-time
  bodyTextarea.addEventListener('input', () => {
    const val = bodyTextarea.value.trim();
    const errorEl = document.getElementById('json-error');
    if (!val) {
      errorEl.textContent = '';
      bodyTextarea.classList.remove('is-invalid');
      return;
    }
    try {
      JSON.parse(val);
      errorEl.textContent = '';
      bodyTextarea.classList.remove('is-invalid');
    } catch (e) {
      errorEl.textContent = `Invalid JSON: ${e.message}`;
      bodyTextarea.classList.add('is-invalid');
    }
  });

  // Method Select Styling update
  methodSelect.addEventListener('change', () => {
    const val = methodSelect.value;
    methodSelect.className = 'form-control ' + `opt-${val.toLowerCase()}`;
  });

  // SEND REQUEST HANDLER (Mock Server)
  const sendBtn = document.getElementById('send-btn');
  const responsePlaceholder = document.getElementById('response-placeholder');
  const responseDetails = document.getElementById('response-details');
  const responseStats = document.getElementById('response-stats');
  const responseStatusEl = document.getElementById('response-status');
  const responseTimeEl = document.getElementById('response-time');
  const responseHeadersEl = document.getElementById('response-headers');
  const responseBodyEl = document.getElementById('response-body');

  sendBtn.addEventListener('click', () => {
    const method = methodSelect.value;
    let url = urlInput.value.trim();
    const bodyStr = bodyTextarea.value.trim();
    
    // Set simulator to loading state
    sendBtn.disabled = true;
    sendBtn.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';
    
    // Generate simulated network delay
    const latency = Math.floor(Math.random() * 150) + 40; // 40ms to 190ms
    
    setTimeout(() => {
      // Restore send button state
      sendBtn.disabled = false;
      sendBtn.innerHTML = 'Send <i class="fa-solid fa-paper-plane"></i>';
      
      // Parse URL endpoint path
      let parsedEndpoint = "";
      let hostMatch = false;
      
      // We check if url starts with our local domain or is a relative/simple route
      if (url.includes('localhost/api/') || url.startsWith('/api/') || url.match(/^api\//)) {
        hostMatch = true;
        const index = url.indexOf('/api/');
        parsedEndpoint = index !== -1 ? url.substring(index) : '/' + url;
      }
      
      // If client hits external site, notify them instead of actual CORS block
      if (!hostMatch) {
        showMockResponse(
          400,
          "Bad Request",
          {
            "error": "Local Database Isolation",
            "message": "The request was blocked. This simulator only operates on 'http://localhost/api/users' mock backend to illustrate real-time local database changes. Please load a Preset or use http://localhost/api/users."
          },
          latency,
          {
            "content-type": "application/json",
            "access-control-allow-origin": "*",
            "date": new Date().toUTCString(),
            "server": "MockSimulatorEngine/2.0"
          }
        );
        return;
      }

      // Check request JSON validity for POST/PUT
      let reqBody = null;
      if ((method === 'POST' || method === 'PUT') && bodyStr) {
        try {
          reqBody = JSON.parse(bodyStr);
        } catch (e) {
          showMockResponse(
            400,
            "Bad Request",
            {
              "error": "Bad Request",
              "message": "Malformed JSON payload in request body.",
              "details": e.message
            },
            latency
          );
          return;
        }
      }

      // ROUTING SYSTEM
      const db = getDB();
      const usersPathRegex = /^\/api\/users\/?$/;
      const userSinglePathRegex = /^\/api\/users\/(\d+)\/?$/;

      // 1. ROUTE: GET /api/users
      if (method === 'GET' && usersPathRegex.test(parsedEndpoint)) {
        showMockResponse(200, "OK", db, latency);
      } 
      
      // 2. ROUTE: GET /api/users/:id
      else if (method === 'GET' && userSinglePathRegex.test(parsedEndpoint)) {
        const match = parsedEndpoint.match(userSinglePathRegex);
        const userId = parseInt(match[1]);
        const user = db.find(u => u.id === userId);
        
        if (user) {
          showMockResponse(200, "OK", user, latency);
        } else {
          showMockResponse(404, "Not Found", {
            "error": "Not Found",
            "message": `User with ID ${userId} does not exist.`
          }, latency);
        }
      } 
      
      // 3. ROUTE: POST /api/users
      else if (method === 'POST' && usersPathRegex.test(parsedEndpoint)) {
        if (!reqBody || !reqBody.name || !reqBody.email) {
          showMockResponse(400, "Bad Request", {
            "error": "Bad Request",
            "message": "Required fields: 'name' and 'email' are missing."
          }, latency);
          return;
        }
        
        const nextId = db.length > 0 ? Math.max(...db.map(u => u.id)) + 1 : 1;
        const newUser = {
          id: nextId,
          name: reqBody.name,
          email: reqBody.email,
          role: reqBody.role || "Viewer"
        };
        
        db.push(newUser);
        saveDB(db);
        
        showMockResponse(201, "Created", newUser, latency);
        
        // Render DB and animate addition
        renderDBVisualizer();
        highlightDBItemChange(newUser.id, 'updated');
      } 
      
      // 4. ROUTE: PUT /api/users/:id
      else if (method === 'PUT' && userSinglePathRegex.test(parsedEndpoint)) {
        const match = parsedEndpoint.match(userSinglePathRegex);
        const userId = parseInt(match[1]);
        const userIdx = db.findIndex(u => u.id === userId);
        
        if (userIdx === -1) {
          showMockResponse(404, "Not Found", {
            "error": "Not Found",
            "message": `Cannot update. User with ID ${userId} does not exist.`
          }, latency);
          return;
        }
        
        if (!reqBody || (!reqBody.name && !reqBody.email && !reqBody.role)) {
          showMockResponse(400, "Bad Request", {
            "error": "Bad Request",
            "message": "JSON body must contain at least one field to update ('name', 'email', 'role')."
          }, latency);
          return;
        }
        
        // Merge updates
        db[userIdx] = {
          ...db[userIdx],
          name: reqBody.name !== undefined ? reqBody.name : db[userIdx].name,
          email: reqBody.email !== undefined ? reqBody.email : db[userIdx].email,
          role: reqBody.role !== undefined ? reqBody.role : db[userIdx].role
        };
        
        saveDB(db);
        showMockResponse(200, "OK", db[userIdx], latency);
        
        // Render DB and animate update
        renderDBVisualizer();
        highlightDBItemChange(userId, 'updated');
      } 
      
      // 5. ROUTE: DELETE /api/users/:id
      else if (method === 'DELETE' && userSinglePathRegex.test(parsedEndpoint)) {
        const match = parsedEndpoint.match(userSinglePathRegex);
        const userId = parseInt(match[1]);
        const userIdx = db.findIndex(u => u.id === userId);
        
        if (userIdx === -1) {
          showMockResponse(404, "Not Found", {
            "error": "Not Found",
            "message": `Cannot delete. User with ID ${userId} does not exist.`
          }, latency);
          return;
        }
        
        // Animate deletion in DB visualizer first, then delete & re-render
        highlightDBItemChange(userId, 'deleted');
        
        setTimeout(() => {
          const filteredDb = db.filter(u => u.id !== userId);
          saveDB(filteredDb);
          renderDBVisualizer();
        }, 500);
        
        showMockResponse(200, "OK", {
          "success": true,
          "message": `User with ID ${userId} was successfully deleted.`
        }, latency);
      } 
      
      // 6. ROUTE: Not Found / Invalid URL
      else {
        showMockResponse(404, "Not Found", {
          "error": "Not Found",
          "message": "Resource endpoint not found. Supported endpoints are /api/users or /api/users/:id"
        }, latency);
      }

    }, latency);
  });

  // Display Response Details helper
  function showMockResponse(status, statusText, body, latency, headers = null) {
    // Show sections
    responsePlaceholder.style.display = 'none';
    responseDetails.style.display = 'flex';
    responseStats.style.display = 'flex';
    
    // Status Code and timing badges
    responseStatusEl.textContent = `${status} ${statusText}`;
    // Assign status class color
    responseStatusEl.className = 'stat-badge';
    if (status >= 200 && status < 300) {
      responseStatusEl.classList.add('status-200');
    } else {
      responseStatusEl.classList.add('status-400');
    }
    
    responseTimeEl.innerHTML = `<i class="fa-regular fa-clock"></i> ${latency}ms`;
    
    // Set headers
    const respHeaders = headers || {
      "content-type": "application/json; charset=utf-8",
      "connection": "keep-alive",
      "date": new Date().toUTCString(),
      "server": "MockSimulatorEngine/2.0",
      "cache-control": "no-store, no-cache, must-revalidate",
      "x-powered-by": "LocalRESTSandbox"
    };
    
    let headerStr = "";
    for (const [key, val] of Object.entries(respHeaders)) {
      headerStr += `${key}: ${val}\n`;
    }
    responseHeadersEl.textContent = headerStr;
    
    // Format JSON body
    responseBodyEl.innerHTML = syntaxHighlightJSON(body);
  }

  // QUIZ ENGINE DATA & LOGIC
  const QUIZ_QUESTIONS = [
    {
      question: "Which HTTP method is designed to be both safe and idempotent, meaning it only reads data and doesn't change backend state?",
      options: ["POST", "PUT", "GET", "DELETE"],
      answer: 2,
      explanation: "GET is the standard HTTP method used to read or retrieve a representation of a resource. It is designed to be safe and idempotent, meaning calling it multiple times will never modify the database state."
    },
    {
      question: "If you want to send payload data to the server to create a new user profile, which HTTP method is most appropriate?",
      options: ["GET", "PUT", "POST", "PATCH"],
      answer: 2,
      explanation: "POST is the primary method used to send data to a server to create a new resource. It is neither safe nor idempotent."
    },
    {
      question: "What HTTP status code is standard for representing a client requesting an endpoint that does not exist?",
      options: ["401 Unauthorized", "403 Forbidden", "500 Internal Server Error", "404 Not Found"],
      answer: 3,
      explanation: "404 Not Found indicates that the server cannot find the requested resource or path."
    },
    {
      question: "Which HTTP status code represents a successful request that created a new resource (e.g. after a POST request)?",
      options: ["200 OK", "201 Created", "204 No Content", "301 Moved Permanently"],
      answer: 1,
      explanation: "201 Created is the standard response code indicating that the request succeeded and a new resource was created successfully."
    },
    {
      question: "Following RESTful API naming conventions, which of these is the most appropriate endpoint pattern for fetching a list of active products?",
      options: ["GET /getAllProducts", "POST /products/get", "GET /products", "GET /product/all"],
      answer: 2,
      explanation: "RESTful design recommends using plural nouns for collections (e.g., /products) and using standard HTTP verbs (GET) instead of placing actions or verbs in the URI structure."
    },
    {
      question: "What does it mean for an API operation to be 'Idempotent'?",
      options: [
        "It executes in less than 10ms.",
        "Making the same request multiple times has the exact same side-effect as a single request.",
        "The endpoint requires user authentication.",
        "The resource deletes itself after 24 hours."
      ],
      answer: 1,
      explanation: "An idempotent HTTP method is one where multiple identical requests will have the same effect on the server state as a single request. GET, PUT, and DELETE are idempotent, whereas POST is not."
    }
  ];

  let currentQuestionIndex = 0;
  let quizScore = 0;
  let optionSelected = false;

  const startQuizBtn = document.getElementById('start-quiz-btn');
  const quizStartScreen = document.getElementById('quiz-start-screen');
  const quizQuestionScreen = document.getElementById('quiz-question-screen');
  const quizResultScreen = document.getElementById('quiz-result-screen');
  
  const currentQNumEl = document.getElementById('current-q-num');
  const currentScoreEl = document.getElementById('current-score');
  const quizProgressBar = document.getElementById('quiz-progress');
  const questionTextEl = document.getElementById('question-text');
  const optionsContainer = document.getElementById('options-container');
  const explanationContainer = document.getElementById('explanation-container');
  const explanationTitle = document.getElementById('explanation-title');
  const explanationText = document.getElementById('explanation-text');
  const nextQuestionBtn = document.getElementById('next-question-btn');
  
  const resultTitleEl = document.getElementById('result-title');
  const resultScoreTextEl = document.getElementById('result-score-text');
  const resultFeedbackEl = document.getElementById('result-feedback');
  const restartQuizBtn = document.getElementById('restart-quiz-btn');
  const quizToPlaygroundBtn = document.getElementById('quiz-to-playground-btn');
  
  // Start Quiz
  if (startQuizBtn) {
    startQuizBtn.addEventListener('click', () => {
      quizStartScreen.classList.remove('active');
      quizQuestionScreen.classList.add('active');
      currentQuestionIndex = 0;
      quizScore = 0;
      currentScoreEl.textContent = '0';
      loadQuizQuestion();
    });
  }

  // Load Quiz Question
  function loadQuizQuestion() {
    optionSelected = false;
    explanationContainer.style.display = 'none';
    optionsContainer.innerHTML = '';
    
    const q = QUIZ_QUESTIONS[currentQuestionIndex];
    currentQNumEl.textContent = currentQuestionIndex + 1;
    questionTextEl.textContent = q.question;
    
    // Progress bar calculation
    const progressPercent = ((currentQuestionIndex + 1) / QUIZ_QUESTIONS.length) * 100;
    quizProgressBar.style.width = `${progressPercent}%`;
    
    q.options.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.className = 'option-btn';
      btn.innerHTML = `<span>${opt}</span> <i class="fa-regular fa-circle"></i>`;
      
      btn.addEventListener('click', () => {
        if (optionSelected) return; // Prevent multiple clicks
        optionSelected = true;
        
        // Disable all option buttons
        const allBtns = optionsContainer.querySelectorAll('.option-btn');
        allBtns.forEach(b => b.disabled = true);
        
        const isCorrect = idx === q.answer;
        if (isCorrect) {
          quizScore++;
          currentScoreEl.textContent = quizScore;
          btn.classList.add('correct');
          btn.querySelector('i').className = 'fa-solid fa-circle-check';
          
          explanationTitle.textContent = "Correct! 🎉";
          explanationTitle.className = "text-success";
        } else {
          btn.classList.add('incorrect');
          btn.querySelector('i').className = 'fa-solid fa-circle-xmark';
          
          // Highlight correct answer
          allBtns[q.answer].classList.add('correct');
          allBtns[q.answer].querySelector('i').className = 'fa-solid fa-circle-check';
          
          explanationTitle.textContent = "Incorrect";
          explanationTitle.className = "text-danger";
        }
        
        explanationText.textContent = q.explanation;
        explanationContainer.style.display = 'block';
      });
      
      optionsContainer.appendChild(btn);
    });
  }

  // Next Question click
  if (nextQuestionBtn) {
    nextQuestionBtn.addEventListener('click', () => {
      currentQuestionIndex++;
      if (currentQuestionIndex < QUIZ_QUESTIONS.length) {
        loadQuizQuestion();
      } else {
        showQuizResults();
      }
    });
  }

  // Show Quiz Results
  function showQuizResults() {
    quizQuestionScreen.classList.remove('active');
    quizResultScreen.classList.add('active');
    
    resultScoreTextEl.textContent = `You scored ${quizScore} out of ${QUIZ_QUESTIONS.length} points.`;
    
    const iconContainer = document.getElementById('result-icon-container');
    
    if (quizScore === QUIZ_QUESTIONS.length) {
      resultTitleEl.textContent = "REST API Master! 🏆";
      resultFeedbackEl.textContent = "Outstanding! You got a perfect score. You fully understand REST principles and status codes.";
      iconContainer.innerHTML = '<i class="fa-solid fa-trophy text-warning" style="color: #fbbf24;"></i>';
    } else if (quizScore >= 4) {
      resultTitleEl.textContent = "Great Job! 🌟";
      resultFeedbackEl.textContent = "Very good understanding! Just a few minor points to review, but you're ready to design RESTful APIs.";
      iconContainer.innerHTML = '<i class="fa-solid fa-star text-info" style="color: #60a5fa;"></i>';
    } else {
      resultTitleEl.textContent = "Keep Learning! 📚";
      resultFeedbackEl.textContent = "You're getting there! Try reviewing the REST Guide tab and play with the requests in the Playground, then try again.";
      iconContainer.innerHTML = '<i class="fa-solid fa-book-open text-muted"></i>';
    }
  }

  // Restart Quiz
  if (restartQuizBtn) {
    restartQuizBtn.addEventListener('click', () => {
      quizResultScreen.classList.remove('active');
      quizQuestionScreen.classList.add('active');
      currentQuestionIndex = 0;
      quizScore = 0;
      currentScoreEl.textContent = '0';
      loadQuizQuestion();
    });
  }

  // Back to playground
  if (quizToPlaygroundBtn) {
    quizToPlaygroundBtn.addEventListener('click', () => {
      quizResultScreen.classList.remove('active');
      document.querySelector('.nav-btn[data-target="playground"]').click();
    });
  }
});
