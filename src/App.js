import React, { useState, useEffect, useRef } from "react";
import {
  Search,
  Send,
  Clock,
  AlertCircle,
  User,
  MessageSquare,
} from "lucide-react";

const styles = `
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  
  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  }
  
  .app-container {
    height: 100vh;
    display: flex;
    flex-direction: column;
    background: #f8fafc;
  }
  
  .login-container {
    min-height: 100vh;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
  }
  
  .login-box {
    background: white;
    border-radius: 16px;
    box-shadow: 0 20px 60px rgba(0,0,0,0.3);
    padding: 40px;
    width: 100%;
    max-width: 400px;
  }
  
  .login-icon {
    background: #667eea;
    color: white;
    padding: 16px;
    border-radius: 50%;
    display: inline-flex;
    margin-bottom: 20px;
  }
  
  .login-title {
    font-size: 28px;
    font-weight: 700;
    color: #1e293b;
    margin-bottom: 8px;
  }
  
  .login-subtitle {
    color: #64748b;
    margin-bottom: 30px;
  }
  
  .input-field {
    width: 100%;
    padding: 12px 16px;
    border: 2px solid #e2e8f0;
    border-radius: 8px;
    font-size: 16px;
    margin-bottom: 16px;
    transition: all 0.3s;
  }
  
  .input-field:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
  
  .btn-primary {
    width: 100%;
    background: #667eea;
    color: white;
    padding: 14px;
    border: none;
    border-radius: 8px;
    font-size: 16px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s;
  }
  
  .btn-primary:hover {
    background: #5568d3;
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
  }
  
  .header {
    background: white;
    border-bottom: 1px solid #e2e8f0;
    padding: 16px 24px;
  }
  
  .header-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  
  .header-left {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  
  .header-icon {
    background: #667eea;
    color: white;
    padding: 10px;
    border-radius: 8px;
    display: flex;
  }
  
  .header-title {
    font-size: 20px;
    font-weight: 700;
    color: #1e293b;
  }
  
  .header-agent {
    font-size: 14px;
    color: #64748b;
  }
  
  .stats-container {
    display: flex;
    gap: 16px;
  }
  
  .stat-card {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 16px;
    border-radius: 8px;
  }
  
  .stat-urgent {
    background: #fef2f2;
  }
  
  .stat-open {
    background: #fffbeb;
  }
  
  .stat-progress {
    background: #eff6ff;
  }
  
  .stat-icon-red {
    color: #dc2626;
  }
  
  .stat-icon-yellow {
    color: #d97706;
  }
  
  .stat-icon-blue {
    color: #2563eb;
  }
  
  .stat-number {
    font-weight: 700;
  }
  
  .stat-number-red {
    color: #dc2626;
  }
  
  .stat-number-yellow {
    color: #d97706;
  }
  
  .stat-number-blue {
    color: #2563eb;
  }
  
  .main-content {
    flex: 1;
    display: flex;
    overflow: hidden;
  }
  
  .sidebar {
    width: 33.333%;
    border-right: 1px solid #e2e8f0;
    background: white;
    display: flex;
    flex-direction: column;
  }
  
  .search-section {
    padding: 16px;
    border-bottom: 1px solid #e2e8f0;
  }
  
  .search-input-wrapper {
    position: relative;
    margin-bottom: 12px;
  }
  
  .search-icon {
    position: absolute;
    left: 12px;
    top: 50%;
    transform: translateY(-50%);
    color: #94a3b8;
  }
  
  .search-input {
    width: 100%;
    padding: 10px 10px 10px 40px;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    font-size: 14px;
  }
  
  .search-input:focus {
    outline: none;
    border-color: #667eea;
  }
  
  .filter-row {
    display: flex;
    gap: 8px;
  }
  
  .filter-select {
    flex: 1;
    padding: 8px 12px;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    font-size: 13px;
    background: white;
  }
  
  .filter-select:focus {
    outline: none;
    border-color: #667eea;
  }
  
  .messages-list {
    flex: 1;
    overflow-y: auto;
  }
  
  .message-item {
    padding: 16px;
    border-bottom: 1px solid #e2e8f0;
    cursor: pointer;
    transition: background 0.2s;
  }
  
  .message-item:hover {
    background: #f8fafc;
  }
  
  .message-item-selected {
    background: #eef2ff;
  }
  
  .message-header {
    display: flex;
    align-items: start;
    justify-content: space-between;
    margin-bottom: 8px;
  }
  
  .message-customer {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 4px;
  }
  
  .customer-name {
    font-weight: 600;
    color: #1e293b;
  }
  
  .urgent-badge {
    background: #fecaca;
    color: #991b1b;
    font-size: 11px;
    padding: 2px 8px;
    border-radius: 4px;
    font-weight: 700;
  }
  
  .message-preview {
    font-size: 14px;
    color: #475569;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  
  .message-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 12px;
    color: #64748b;
    margin-top: 8px;
  }
  
  .status-badge {
    padding: 4px 8px;
    border-radius: 4px;
    font-size: 11px;
    font-weight: 600;
  }
  
  .status-open {
    background: #fef3c7;
    color: #92400e;
  }
  
  .status-progress {
    background: #dbeafe;
    color: #1e40af;
  }
  
  .status-responded {
    background: #d1fae5;
    color: #065f46;
  }
  
  .status-closed {
    background: #f1f5f9;
    color: #475569;
  }
  
  .detail-container {
    flex: 1;
    display: flex;
  }
  
  .chat-area {
    flex: 1;
    display: flex;
    flex-direction: column;
    background: white;
  }
  
  .chat-header {
    border-bottom: 1px solid #e2e8f0;
    padding: 16px;
  }
  
  .chat-header-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  
  .chat-customer-info h2 {
    font-size: 18px;
    font-weight: 700;
    color: #1e293b;
    margin-bottom: 4px;
  }
  
  .chat-customer-info p {
    font-size: 14px;
    color: #64748b;
  }
  
  .chat-actions {
    display: flex;
    gap: 8px;
  }
  
  .btn-assign {
    padding: 10px 16px;
    background: #667eea;
    color: white;
    border: none;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
  }
  
  .btn-assign:hover {
    background: #5568d3;
  }
  
  .btn-close {
    padding: 10px 16px;
    background: #64748b;
    color: white;
    border: none;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
  }
  
  .btn-close:hover {
    background: #475569;
  }
  
  .messages-container {
    flex: 1;
    overflow-y: auto;
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  
  .message-bubble {
    max-width: 65%;
    padding: 12px 16px;
    border-radius: 12px;
  }
  
  .message-customer-bubble {
    align-self: flex-start;
    background: #f1f5f9;
    color: #1e293b;
  }
  
  .message-agent-bubble {
    align-self: flex-end;
    background: #667eea;
    color: white;
  }
  
  .message-text {
    margin-bottom: 8px;
  }
  
  .message-meta {
    font-size: 12px;
    opacity: 0.7;
  }
  
  .reply-section {
    border-top: 1px solid #e2e8f0;
    padding: 16px;
  }
  
  .canned-toggle {
    margin-bottom: 8px;
  }
  
  .btn-canned {
    padding: 8px 12px;
    background: #f1f5f9;
    color: #475569;
    border: none;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
  }
  
  .btn-canned:hover {
    background: #e2e8f0;
  }
  
  .canned-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 8px;
    margin-bottom: 12px;
  }
  
  .canned-item {
    text-align: left;
    padding: 10px;
    background: #eff6ff;
    border: 1px solid #bfdbfe;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.2s;
  }
  
  .canned-item:hover {
    background: #dbeafe;
  }
  
  .canned-title {
    font-weight: 600;
    color: #1e3a8a;
    font-size: 13px;
    margin-bottom: 4px;
  }
  
  .canned-preview {
    font-size: 11px;
    color: #3b82f6;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  
  .reply-form {
    display: flex;
    gap: 8px;
  }
  
  .reply-textarea {
    flex: 1;
    padding: 10px 12px;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    font-size: 14px;
    font-family: inherit;
    resize: none;
  }
  
  .reply-textarea:focus {
    outline: none;
    border-color: #667eea;
  }
  
  .btn-send {
    padding: 0 20px;
    background: #667eea;
    color: white;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.2s;
  }
  
  .btn-send:hover {
    background: #5568d3;
  }
  
  .btn-send:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
  
  .customer-panel {
    width: 320px;
    border-left: 1px solid #e2e8f0;
    background: #f8fafc;
    padding: 16px;
    overflow-y: auto;
  }
  
  .panel-title {
    font-weight: 700;
    color: #1e293b;
    margin-bottom: 16px;
  }
  
  .info-card {
    background: white;
    border-radius: 12px;
    padding: 16px;
    margin-bottom: 16px;
    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
  }
  
  .customer-header {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 12px;
  }
  
  .customer-avatar {
    background: #ede9fe;
    padding: 12px;
    border-radius: 50%;
  }
  
  .customer-avatar-icon {
    color: #7c3aed;
  }
  
  .customer-details p:first-child {
    font-weight: 600;
    color: #1e293b;
    margin-bottom: 2px;
  }
  
  .customer-details p:last-child {
    font-size: 14px;
    color: #64748b;
  }
  
  .info-row {
    display: flex;
    justify-content: space-between;
    padding: 8px 0;
    font-size: 14px;
  }
  
  .info-label {
    color: #64748b;
  }
  
  .info-value {
    font-weight: 600;
    color: #1e293b;
  }
  
  .status-active {
    color: #16a34a;
  }
  
  .status-pending {
    color: #d97706;
  }
  
  .status-overdue {
    color: #dc2626;
  }
  
  .tip-card {
    background: #eff6ff;
    border: 1px solid #bfdbfe;
    border-radius: 12px;
    padding: 16px;
    margin-top: 16px;
  }
  
  .tip-text {
    font-size: 13px;
    color: #1e40af;
  }
  
  .empty-state {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    background: white;
  }
  
  .empty-content {
    text-align: center;
  }
  
  .empty-icon {
    color: #cbd5e1;
    margin: 0 auto 16px;
  }
  
  .empty-title {
    font-size: 20px;
    font-weight: 600;
    color: #64748b;
    margin-bottom: 8px;
  }
  
  .empty-subtitle {
    color: #94a3b8;
  }
  
  .notification {
    position: fixed;
    top: 16px;
    right: 16px;
    background: #10b981;
    color: white;
    padding: 12px 20px;
    border-radius: 8px;
    box-shadow: 0 10px 25px rgba(0,0,0,0.2);
    z-index: 1000;
    animation: slideIn 0.3s ease-out;
  }
  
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
`;

const generateMockMessages = () => {
  const urgentTopics = [
    "loan approval",
    "loan disbursement",
    "account locked",
    "payment failed",
    "urgent",
    "emergency",
    "immediately",
    "asap",
    "blocked",
    "suspended",
  ];

  const normalTopics = [
    "update profile",
    "change address",
    "how to",
    "question about",
    "general inquiry",
    "information",
    "help with",
  ];

  const customers = [
    {
      id: 1,
      name: "Rajesh Kumar",
      phone: "+91-9876543210",
      status: "active",
      loanAmount: 25000,
    },
    {
      id: 2,
      name: "Priya Sharma",
      phone: "+91-9876543211",
      status: "pending_approval",
      loanAmount: 15000,
    },
    {
      id: 3,
      name: "Amit Patel",
      phone: "+91-9876543212",
      status: "active",
      loanAmount: 30000,
    },
    {
      id: 4,
      name: "Sneha Reddy",
      phone: "+91-9876543213",
      status: "active",
      loanAmount: 20000,
    },
    {
      id: 5,
      name: "Vikram Singh",
      phone: "+91-9876543214",
      status: "overdue",
      loanAmount: 18000,
    },
  ];

  const messages = [];
  let msgId = 1;

  customers.forEach((customer, idx) => {
    const isUrgent = idx % 3 === 0;
    const topics = isUrgent ? urgentTopics : normalTopics;
    const topic = topics[Math.floor(Math.random() * topics.length)];

    const urgentMessages = [
      `Hi, I urgently need to know about my ${topic}. When will my loan be disbursed?`,
      `My account seems to be locked and I can't access my funds. This is urgent!`,
      `I submitted my documents 3 days ago for loan approval. Still waiting. Please help ASAP.`,
      `Payment failed but amount was deducted from my account. Need immediate assistance.`,
    ];

    const normalMessages = [
      `Hello, I would like to ${topic}. Can you guide me?`,
      `I have a question about ${topic}. Could you please help?`,
      `Can you tell me how to ${topic}?`,
      `I need some information about ${topic}.`,
    ];

    const messageTexts = isUrgent ? urgentMessages : normalMessages;
    const text = messageTexts[Math.floor(Math.random() * messageTexts.length)];

    messages.push({
      id: msgId++,
      customerId: customer.id,
      customerName: customer.name,
      customerPhone: customer.phone,
      customerStatus: customer.status,
      loanAmount: customer.loanAmount,
      text: text,
      timestamp: new Date(
        Date.now() - Math.random() * 3600000 * 24
      ).toISOString(),
      status: "open",
      urgency: isUrgent ? "high" : "normal",
      assignedTo: null,
      responses: [],
    });
  });

  return messages.sort((a, b) => {
    if (a.urgency === "high" && b.urgency !== "high") return -1;
    if (a.urgency !== "high" && b.urgency === "high") return 1;
    return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
  });
};

const CANNED_RESPONSES = [
  {
    id: 1,
    title: "Loan Approval Timeline",
    text: "Thank you for contacting Branch! Your loan application is currently under review. Our team typically processes applications within 24-48 hours. You will receive a notification once your application is approved.",
  },
  {
    id: 2,
    title: "Disbursement Process",
    text: 'Your loan has been approved! The funds will be disbursed to your registered bank account within 2-4 business hours. You can track the status in the app under "My Loans".',
  },
  {
    id: 3,
    title: "Document Upload",
    text: 'To complete your application, please upload the following documents: 1) Valid ID proof 2) Address proof 3) Bank statement. You can upload these in the app under "Documents" section.',
  },
  {
    id: 4,
    title: "Account Update",
    text: "You can update your profile information by going to Settings > Profile in the Branch app. If you need to update your phone number or email, please contact us for verification.",
  },
  {
    id: 5,
    title: "Payment Issue",
    text: "We apologize for the inconvenience. Our team is investigating the payment issue. Please allow 24-48 hours for resolution. If the amount was deducted, it will be credited back to your account.",
  },
];

export default function BranchCSApp() {
  const [messages, setMessages] = useState(generateMockMessages());
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [agentName, setAgentName] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterUrgency, setFilterUrgency] = useState("all");
  const [replyText, setReplyText] = useState("");
  const [showCannedResponses, setShowCannedResponses] = useState(false);
  const [notification, setNotification] = useState(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (isLoggedIn) {
      const interval = setInterval(() => {
        const hasNewMessage = Math.random() > 0.7;
        if (hasNewMessage) {
          const newMessage = {
            id: messages.length + 1,
            customerId: Math.floor(Math.random() * 5) + 1,
            customerName: "New Customer",
            customerPhone: "+91-9876543220",
            customerStatus: "active",
            loanAmount: 20000,
            text: "New incoming message from customer...",
            timestamp: new Date().toISOString(),
            status: "open",
            urgency: Math.random() > 0.5 ? "high" : "normal",
            assignedTo: null,
            responses: [],
          };
          setMessages((prev) => [newMessage, ...prev]);
          showNotification("New message received!");
        }
      }, 15000);

      return () => clearInterval(interval);
    }
  }, [isLoggedIn, messages.length]);

  const showNotification = (message) => {
    setNotification(message);
    setTimeout(() => setNotification(null), 3000);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (agentName.trim()) {
      setIsLoggedIn(true);
      showNotification(`Welcome, ${agentName}!`);
    }
  };

  const handleAssignToMe = (messageId) => {
    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === messageId
          ? { ...msg, assignedTo: agentName, status: "in_progress" }
          : msg
      )
    );
    showNotification("Message assigned to you");
  };

  const handleSendReply = () => {
    if (!replyText.trim() || !selectedMessage) return;

    const updatedMessages = messages.map((msg) => {
      if (msg.id === selectedMessage.id) {
        return {
          ...msg,
          responses: [
            ...msg.responses,
            {
              text: replyText,
              agent: agentName,
              timestamp: new Date().toISOString(),
            },
          ],
          status: "responded",
        };
      }
      return msg;
    });

    setMessages(updatedMessages);
    setSelectedMessage({
      ...selectedMessage,
      responses: [
        ...selectedMessage.responses,
        {
          text: replyText,
          agent: agentName,
          timestamp: new Date().toISOString(),
        },
      ],
      status: "responded",
    });
    setReplyText("");
    showNotification("Reply sent successfully!");
  };

  const handleCloseMessage = () => {
    if (!selectedMessage) return;

    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === selectedMessage.id ? { ...msg, status: "closed" } : msg
      )
    );
    setSelectedMessage(null);
    showNotification("Message closed");
  };

  const handleCannedResponse = (response) => {
    setReplyText(response.text);
    setShowCannedResponses(false);
  };

  const filteredMessages = messages.filter((msg) => {
    const matchesSearch =
      searchQuery === "" ||
      msg.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
      msg.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      msg.customerPhone.includes(searchQuery);

    const matchesStatus = filterStatus === "all" || msg.status === filterStatus;
    const matchesUrgency =
      filterUrgency === "all" || msg.urgency === filterUrgency;

    return matchesSearch && matchesStatus && matchesUrgency;
  });

  const stats = {
    open: messages.filter((m) => m.status === "open").length,
    inProgress: messages.filter((m) => m.status === "in_progress").length,
    high: messages.filter((m) => m.urgency === "high" && m.status !== "closed")
      .length,
  };

  if (!isLoggedIn) {
    return (
      <>
        <style>{styles}</style>
        <div className="login-container">
          <div className="login-box">
            <div style={{ textAlign: "center" }}>
              <span className="login-icon">
                <MessageSquare size={32} />
              </span>
            </div>
            <h1 className="login-title" style={{ textAlign: "center" }}>
              Branch CS Portal
            </h1>
            <p className="login-subtitle" style={{ textAlign: "center" }}>
              Sign in to start helping customers
            </p>
            <div>
              <input
                type="text"
                value={agentName}
                onChange={(e) => setAgentName(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleLogin(e)}
                placeholder="Enter your name"
                className="input-field"
              />
              <button onClick={handleLogin} className="btn-primary">
                Sign In
              </button>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <style>{styles}</style>
      <div className="app-container">
        {notification && <div className="notification">{notification}</div>}

        <header className="header">
          <div className="header-content">
            <div className="header-left">
              <span className="header-icon">
                <MessageSquare size={24} />
              </span>
              <div>
                <h1 className="header-title">Branch CS Portal</h1>
                <p className="header-agent">Agent: {agentName}</p>
              </div>
            </div>
            <div className="stats-container">
              <div className="stat-card stat-urgent">
                <AlertCircle size={20} className="stat-icon-red" />
                <span className="stat-number stat-number-red">
                  {stats.high} Urgent
                </span>
              </div>
              <div className="stat-card stat-open">
                <Clock size={20} className="stat-icon-yellow" />
                <span className="stat-number stat-number-yellow">
                  {stats.open} Open
                </span>
              </div>
              <div className="stat-card stat-progress">
                <User size={20} className="stat-icon-blue" />
                <span className="stat-number stat-number-blue">
                  {stats.inProgress} In Progress
                </span>
              </div>
            </div>
          </div>
        </header>

        <div className="main-content">
          <div className="sidebar">
            <div className="search-section">
              <div className="search-input-wrapper">
                <Search className="search-icon" size={20} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search messages or customers..."
                  className="search-input"
                />
              </div>
              <div className="filter-row">
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="filter-select"
                >
                  <option value="all">All Status</option>
                  <option value="open">Open</option>
                  <option value="in_progress">In Progress</option>
                  <option value="responded">Responded</option>
                  <option value="closed">Closed</option>
                </select>
                <select
                  value={filterUrgency}
                  onChange={(e) => setFilterUrgency(e.target.value)}
                  className="filter-select"
                >
                  <option value="all">All Urgency</option>
                  <option value="high">High</option>
                  <option value="normal">Normal</option>
                </select>
              </div>
            </div>

            <div className="messages-list">
              {filteredMessages.map((msg) => (
                <div
                  key={msg.id}
                  onClick={() => setSelectedMessage(msg)}
                  className={`message-item ${
                    selectedMessage?.id === msg.id
                      ? "message-item-selected"
                      : ""
                  }`}
                >
                  <div className="message-header">
                    <div style={{ flex: 1 }}>
                      <div className="message-customer">
                        <span className="customer-name">
                          {msg.customerName}
                        </span>
                        {msg.urgency === "high" && (
                          <span className="urgent-badge">URGENT</span>
                        )}
                      </div>
                      <p className="message-preview">{msg.text}</p>
                    </div>
                  </div>
                  <div className="message-footer">
                    <span>{new Date(msg.timestamp).toLocaleTimeString()}</span>
                    <span
                      className={`status-badge ${
                        msg.status === "open"
                          ? "status-open"
                          : msg.status === "in_progress"
                          ? "status-progress"
                          : msg.status === "responded"
                          ? "status-responded"
                          : "status-closed"
                      }`}
                    >
                      {msg.status.replace("_", " ").toUpperCase()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {selectedMessage ? (
            <div className="detail-container">
              <div className="chat-area">
                <div className="chat-header">
                  <div className="chat-header-content">
                    <div className="chat-customer-info">
                      <h2>{selectedMessage.customerName}</h2>
                      <p>{selectedMessage.customerPhone}</p>
                    </div>
                    <div className="chat-actions">
                      {selectedMessage.assignedTo !== agentName &&
                        selectedMessage.status === "open" && (
                          <button
                            onClick={() => handleAssignToMe(selectedMessage.id)}
                            className="btn-assign"
                          >
                            Assign to Me
                          </button>
                        )}
                      {selectedMessage.status !== "closed" && (
                        <button
                          onClick={handleCloseMessage}
                          className="btn-close"
                        >
                          Close
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                <div className="messages-container">
                  <div className="message-bubble message-customer-bubble">
                    <p className="message-text">{selectedMessage.text}</p>
                    <p className="message-meta">
                      {new Date(selectedMessage.timestamp).toLocaleString()}
                    </p>
                  </div>

                  {selectedMessage.responses.map((response, idx) => (
                    <div
                      key={idx}
                      className="message-bubble message-agent-bubble"
                    >
                      <p className="message-text">{response.text}</p>
                      <p className="message-meta">
                        {response.agent} •{" "}
                        {new Date(response.timestamp).toLocaleString()}
                      </p>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>

                {selectedMessage.status !== "closed" && (
                  <div className="reply-section">
                    <div className="canned-toggle">
                      <button
                        onClick={() =>
                          setShowCannedResponses(!showCannedResponses)
                        }
                        className="btn-canned"
                      >
                        {showCannedResponses ? "Hide" : "Show"} Quick Replies
                      </button>
                    </div>

                    {showCannedResponses && (
                      <div className="canned-grid">
                        {CANNED_RESPONSES.map((response) => (
                          <button
                            key={response.id}
                            onClick={() => handleCannedResponse(response)}
                            className="canned-item"
                          >
                            <div className="canned-title">{response.title}</div>
                            <div className="canned-preview">
                              {response.text}
                            </div>
                          </button>
                        ))}
                      </div>
                    )}

                    <div className="reply-form">
                      <textarea
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        placeholder="Type your reply..."
                        className="reply-textarea"
                        rows={3}
                      />
                      <button
                        onClick={handleSendReply}
                        disabled={!replyText.trim()}
                        className="btn-send"
                      >
                        <Send size={20} />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div className="customer-panel">
                <h3 className="panel-title">Customer Details</h3>

                <div className="info-card">
                  <div className="customer-header">
                    <span className="customer-avatar">
                      <User size={24} className="customer-avatar-icon" />
                    </span>
                    <div className="customer-details">
                      <p>{selectedMessage.customerName}</p>
                      <p>{selectedMessage.customerPhone}</p>
                    </div>
                  </div>

                  <div>
                    <div className="info-row">
                      <span className="info-label">Status:</span>
                      <span
                        className={`info-value ${
                          selectedMessage.customerStatus === "active"
                            ? "status-active"
                            : selectedMessage.customerStatus ===
                              "pending_approval"
                            ? "status-pending"
                            : "status-overdue"
                        }`}
                      >
                        {selectedMessage.customerStatus
                          .replace("_", " ")
                          .toUpperCase()}
                      </span>
                    </div>
                    <div className="info-row">
                      <span className="info-label">Loan Amount:</span>
                      <span className="info-value">
                        ₹{selectedMessage.loanAmount.toLocaleString()}
                      </span>
                    </div>
                    <div className="info-row">
                      <span className="info-label">Customer ID:</span>
                      <span className="info-value">
                        #{selectedMessage.customerId}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="info-card">
                  <h4 className="panel-title">Message Info</h4>
                  <div>
                    <div className="info-row">
                      <span className="info-label">Urgency:</span>
                      <span
                        className={`info-value ${
                          selectedMessage.urgency === "high"
                            ? "status-overdue"
                            : ""
                        }`}
                      >
                        {selectedMessage.urgency.toUpperCase()}
                      </span>
                    </div>
                    <div className="info-row">
                      <span className="info-label">Assigned to:</span>
                      <span className="info-value">
                        {selectedMessage.assignedTo || "Unassigned"}
                      </span>
                    </div>
                    <div className="info-row">
                      <span className="info-label">Responses:</span>
                      <span className="info-value">
                        {selectedMessage.responses.length}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="tip-card">
                  <p className="tip-text">
                    <strong>💡 Tip:</strong> Use quick replies for common
                    questions to save time and maintain consistency.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-content">
                <MessageSquare size={64} className="empty-icon" />
                <h3 className="empty-title">No message selected</h3>
                <p className="empty-subtitle">
                  Select a message from the list to view details and respond
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
