const { useState, useEffect, useRef } = React;

// Predefined categories
const CATEGORIES = ['Personal', 'Work', 'Ideas', 'Todo', 'Important'];

// Predefined colors for notes
const NOTE_COLORS = [
    { name: 'Default', value: 'default', bg: 'rgba(30, 36, 66, 0.6)' },
    { name: 'Purple', value: 'purple', bg: 'rgba(139, 92, 246, 0.15)' },
    { name: 'Blue', value: 'blue', bg: 'rgba(59, 130, 246, 0.15)' },
    { name: 'Green', value: 'green', bg: 'rgba(34, 197, 94, 0.15)' },
    { name: 'Yellow', value: 'yellow', bg: 'rgba(234, 179, 8, 0.15)' },
    { name: 'Red', value: 'red', bg: 'rgba(239, 68, 68, 0.15)' },
    { name: 'Pink', value: 'pink', bg: 'rgba(236, 72, 153, 0.15)' }
];

// Note Templates
const NOTE_TEMPLATES = [
    { id: 'blank', name: 'Blank', icon: '📄', title: '', content: '' },
    { id: 'meeting', name: 'Meeting', icon: '📅', title: 'Meeting Notes', content: '**Date:** \n**Attendees:** \n**Agenda:** \n\n**Discussion Points:**\n- \n\n**Action Items:**\n- \n\n**Next Steps:**\n- ' },
    { id: 'todo', name: 'To-Do', icon: '✅', title: 'To-Do List', content: '**Priority Tasks:**\n- [ ] \n- [ ] \n- [ ] \n\n**Later:**\n- [ ] \n- [ ] ' },
    { id: 'idea', name: 'Idea', icon: '💡', title: 'New Idea', content: '**Concept:** \n\n**Why it matters:** \n\n**Next steps:** \n\n**Resources needed:** ' },
    { id: 'journal', name: 'Journal', icon: '📔', title: 'Daily Journal', content: '**Today\'s Date:** \n\n**Mood:** \n\n**Highlights:** \n- \n\n**Challenges:** \n- \n\n**Grateful for:** \n- ' },
    { id: 'project', name: 'Project', icon: '🚀', title: 'Project Plan', content: '**Project Name:** \n\n**Goal:** \n\n**Timeline:** \n\n**Milestones:**\n1. \n2. \n3. \n\n**Resources:** ' }
];

// Utility function to generate unique IDs
const generateId = () => {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// Utility function to format date
const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    const options = {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return date.toLocaleDateString('en-US', options);
};

// Simple markdown parser
const parseMarkdown = (text) => {
    if (!text) return '';

    let html = text;

    // Headers
    html = html.replace(/^### (.*$)/gim, '<h3>$1</h3>');
    html = html.replace(/^## (.*$)/gim, '<h2>$1</h2>');
    html = html.replace(/^# (.*$)/gim, '<h1>$1</h1>');

    // Bold
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

    // Italic
    html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');

    // Code
    html = html.replace(/`(.*?)`/g, '<code>$1</code>');

    // Links
    html = html.replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank">$1</a>');

    // Line breaks
    html = html.replace(/\n/g, '<br>');

    // Unordered lists
    html = html.replace(/^\- (.*$)/gim, '<li>$1</li>');
    html = html.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>');

    // Checkboxes
    html = html.replace(/\[ \]/g, '<input type="checkbox" disabled>');
    html = html.replace(/\[x\]/gi, '<input type="checkbox" checked disabled>');

    return html;
};

// Main App Component
function NotesApp() {
    // State management
    const [notes, setNotes] = useState([]);
    const [currentNote, setCurrentNote] = useState({
        title: '',
        content: '',
        category: '',
        tags: [],
        color: 'default',
        isPinned: false,
        reminder: '',
        dueDate: ''
    });
    const [editingId, setEditingId] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [filterCategory, setFilterCategory] = useState('All');
    const [sortBy, setSortBy] = useState('updated');
    const [theme, setTheme] = useState('dark');
    const [tagInput, setTagInput] = useState('');
    const [showTemplates, setShowTemplates] = useState(false);
    const [viewMode, setViewMode] = useState('edit'); // 'edit' or 'preview'
    const [draggedNote, setDraggedNote] = useState(null);

    // Refs for input focus
    const titleInputRef = useRef(null);
    const contentInputRef = useRef(null);

    // Load notes and theme from localStorage on component mount
    useEffect(() => {
        const savedNotes = localStorage.getItem('notes');
        if (savedNotes) {
            try {
                const parsedNotes = JSON.parse(savedNotes);
                setNotes(parsedNotes);
            } catch (error) {
                console.error('Error loading notes from localStorage:', error);
            }
        }

        const savedTheme = localStorage.getItem('theme') || 'dark';
        setTheme(savedTheme);
        document.documentElement.setAttribute('data-theme', savedTheme);
    }, []);

    // Save notes to localStorage whenever notes change
    useEffect(() => {
        localStorage.setItem('notes', JSON.stringify(notes));
    }, [notes]);

    // Save theme to localStorage
    useEffect(() => {
        localStorage.setItem('theme', theme);
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    // Focus on title input when component mounts
    useEffect(() => {
        if (titleInputRef.current) {
            titleInputRef.current.focus();
        }
    }, []);

    // Handle input changes
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setCurrentNote(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Handle tag input
    const handleAddTag = (e) => {
        if (e.key === 'Enter' && tagInput.trim()) {
            e.preventDefault();
            if (!currentNote.tags.includes(tagInput.trim())) {
                setCurrentNote(prev => ({
                    ...prev,
                    tags: [...prev.tags, tagInput.trim()]
                }));
            }
            setTagInput('');
        }
    };

    // Remove tag
    const handleRemoveTag = (tagToRemove) => {
        setCurrentNote(prev => ({
            ...prev,
            tags: prev.tags.filter(tag => tag !== tagToRemove)
        }));
    };

    // Apply text formatting
    const applyFormatting = (format) => {
        const textarea = contentInputRef.current;
        if (!textarea) return;

        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const selectedText = currentNote.content.substring(start, end);
        let formattedText = '';

        switch (format) {
            case 'bold':
                formattedText = `**${selectedText}**`;
                break;
            case 'italic':
                formattedText = `*${selectedText}*`;
                break;
            case 'code':
                formattedText = `\`${selectedText}\``;
                break;
            case 'h1':
                formattedText = `# ${selectedText}`;
                break;
            case 'h2':
                formattedText = `## ${selectedText}`;
                break;
            case 'h3':
                formattedText = `### ${selectedText}`;
                break;
            case 'ul':
                formattedText = `- ${selectedText}`;
                break;
            case 'checkbox':
                formattedText = `- [ ] ${selectedText}`;
                break;
            default:
                formattedText = selectedText;
        }

        const newContent = currentNote.content.substring(0, start) + formattedText + currentNote.content.substring(end);
        setCurrentNote(prev => ({ ...prev, content: newContent }));

        // Restore focus and selection
        setTimeout(() => {
            textarea.focus();
            textarea.setSelectionRange(start, start + formattedText.length);
        }, 0);
    };

    // Apply template
    const applyTemplate = (template) => {
        setCurrentNote(prev => ({
            ...prev,
            title: template.title,
            content: template.content
        }));
        setShowTemplates(false);
        if (titleInputRef.current) {
            titleInputRef.current.focus();
        }
    };

    // Add or update note
    const handleSaveNote = () => {
        if (!currentNote.title.trim() && !currentNote.content.trim()) {
            alert('Please enter a title or content for your note');
            return;
        }

        if (editingId) {
            // Update existing note
            setNotes(prevNotes =>
                prevNotes.map(note =>
                    note.id === editingId
                        ? {
                            ...note,
                            title: currentNote.title.trim() || 'Untitled Note',
                            content: currentNote.content.trim(),
                            category: currentNote.category,
                            tags: currentNote.tags,
                            color: currentNote.color,
                            isPinned: currentNote.isPinned,
                            reminder: currentNote.reminder,
                            dueDate: currentNote.dueDate,
                            updatedAt: Date.now()
                        }
                        : note
                )
            );
            setEditingId(null);
        } else {
            // Add new note
            const newNote = {
                id: generateId(),
                title: currentNote.title.trim() || 'Untitled Note',
                content: currentNote.content.trim(),
                category: currentNote.category,
                tags: currentNote.tags,
                color: currentNote.color,
                isPinned: currentNote.isPinned,
                reminder: currentNote.reminder,
                dueDate: currentNote.dueDate,
                createdAt: Date.now(),
                updatedAt: Date.now()
            };
            setNotes(prevNotes => [newNote, ...prevNotes]);
        }

        // Reset form
        setCurrentNote({
            title: '',
            content: '',
            category: '',
            tags: [],
            color: 'default',
            isPinned: false,
            reminder: '',
            dueDate: ''
        });
        setViewMode('edit');

        // Focus back on title input
        if (titleInputRef.current) {
            titleInputRef.current.focus();
        }
    };

    // Edit note
    const handleEditNote = (note) => {
        setCurrentNote({
            title: note.title === 'Untitled Note' ? '' : note.title,
            content: note.content,
            category: note.category || '',
            tags: note.tags || [],
            color: note.color || 'default',
            isPinned: note.isPinned || false,
            reminder: note.reminder || '',
            dueDate: note.dueDate || ''
        });
        setEditingId(note.id);
        setViewMode('edit');

        // Scroll to top and focus on title input
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setTimeout(() => {
            if (titleInputRef.current) {
                titleInputRef.current.focus();
            }
        }, 300);
    };

    // Delete note
    const handleDeleteNote = (id) => {
        if (window.confirm('Are you sure you want to delete this note?')) {
            setNotes(prevNotes => prevNotes.filter(note => note.id !== id));

            // If we're editing this note, clear the form
            if (editingId === id) {
                setCurrentNote({
                    title: '',
                    content: '',
                    category: '',
                    tags: [],
                    color: 'default',
                    isPinned: false,
                    reminder: '',
                    dueDate: ''
                });
                setEditingId(null);
            }
        }
    };

    // Toggle pin
    const handleTogglePin = (id) => {
        setNotes(prevNotes =>
            prevNotes.map(note =>
                note.id === id ? { ...note, isPinned: !note.isPinned } : note
            )
        );
    };

    // Cancel editing
    const handleCancelEdit = () => {
        setCurrentNote({
            title: '',
            content: '',
            category: '',
            tags: [],
            color: 'default',
            isPinned: false,
            reminder: '',
            dueDate: ''
        });
        setEditingId(null);
        setViewMode('edit');

        if (titleInputRef.current) {
            titleInputRef.current.focus();
        }
    };

    // Export notes
    const handleExportNotes = () => {
        const dataStr = JSON.stringify(notes, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `notes-backup-${Date.now()}.json`;
        link.click();
        URL.revokeObjectURL(url);
    };

    // Import notes
    const handleImportNotes = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                try {
                    const importedNotes = JSON.parse(event.target.result);
                    if (Array.isArray(importedNotes)) {
                        setNotes(prevNotes => [...importedNotes, ...prevNotes]);
                        alert(`Successfully imported ${importedNotes.length} notes!`);
                    } else {
                        alert('Invalid notes file format');
                    }
                } catch (error) {
                    alert('Error importing notes: ' + error.message);
                }
            };
            reader.readAsText(file);
        }
        e.target.value = '';
    };

    // Toggle theme
    const handleToggleTheme = () => {
        setTheme(prev => prev === 'dark' ? 'light' : 'dark');
    };

    // Handle keyboard shortcuts
    const handleKeyDown = (e) => {
        // Ctrl/Cmd + Enter to save
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            e.preventDefault();
            handleSaveNote();
        }

        // Escape to cancel editing
        if (e.key === 'Escape' && editingId) {
            handleCancelEdit();
        }

        // Ctrl/Cmd + B for bold
        if ((e.ctrlKey || e.metaKey) && e.key === 'b') {
            e.preventDefault();
            applyFormatting('bold');
        }

        // Ctrl/Cmd + I for italic
        if ((e.ctrlKey || e.metaKey) && e.key === 'i') {
            e.preventDefault();
            applyFormatting('italic');
        }
    };

    // Drag and drop handlers
    const handleDragStart = (e, note) => {
        setDraggedNote(note);
        e.dataTransfer.effectAllowed = 'move';
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
    };

    const handleDrop = (e, targetNote) => {
        e.preventDefault();
        if (!draggedNote || draggedNote.id === targetNote.id) return;

        const draggedIndex = notes.findIndex(n => n.id === draggedNote.id);
        const targetIndex = notes.findIndex(n => n.id === targetNote.id);

        const newNotes = [...notes];
        newNotes.splice(draggedIndex, 1);
        newNotes.splice(targetIndex, 0, draggedNote);

        setNotes(newNotes);
        setDraggedNote(null);
    };

    // Filter and sort notes
    const getFilteredAndSortedNotes = () => {
        let filtered = notes;

        // Filter by search query
        if (searchQuery) {
            filtered = filtered.filter(note =>
                note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                note.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
                (note.tags && note.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())))
            );
        }

        // Filter by category
        if (filterCategory !== 'All') {
            filtered = filtered.filter(note => note.category === filterCategory);
        }

        // Sort notes
        const sorted = [...filtered].sort((a, b) => {
            // Pinned notes always come first
            if (a.isPinned && !b.isPinned) return -1;
            if (!a.isPinned && b.isPinned) return 1;

            // Then sort by selected criteria
            if (sortBy === 'updated') {
                return b.updatedAt - a.updatedAt;
            } else if (sortBy === 'created') {
                return b.createdAt - a.createdAt;
            } else if (sortBy === 'title') {
                return a.title.localeCompare(b.title);
            }
            return 0;
        });

        return sorted;
    };

    const filteredNotes = getFilteredAndSortedNotes();

    // Calculate statistics
    const stats = {
        total: notes.length,
        pinned: notes.filter(n => n.isPinned).length,
        withReminders: notes.filter(n => n.reminder).length,
        overdue: notes.filter(n => n.dueDate && new Date(n.dueDate) < new Date()).length
    };

    return (
        <div className="app-container">
            {/* Header */}
            <header className="app-header">
                <div className="header-content">
                    <div>
                        <h1 className="app-title">✨ Notes App Premium</h1>
                        <p className="app-subtitle">Capture your thoughts, organize your ideas with powerful features</p>
                    </div>
                    <div className="header-actions">
                        <button
                            className="btn btn-icon"
                            onClick={handleToggleTheme}
                            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                        >
                            {theme === 'dark' ? '☀️' : '🌙'}
                        </button>
                        <button
                            className="btn btn-icon"
                            onClick={handleExportNotes}
                            title="Export notes"
                        >
                            📥
                        </button>
                        <label className="btn btn-icon" title="Import notes">
                            📤
                            <input
                                type="file"
                                accept=".json"
                                onChange={handleImportNotes}
                                style={{ display: 'none' }}
                            />
                        </label>
                    </div>
                </div>
            </header>

            {/* Statistics Panel */}
            <section className="stats-panel">
                <div className="stat-card">
                    <div className="stat-value">{stats.total}</div>
                    <div className="stat-label">Total Notes</div>
                </div>
                <div className="stat-card">
                    <div className="stat-value">{stats.pinned}</div>
                    <div className="stat-label">Pinned</div>
                </div>
                <div className="stat-card">
                    <div className="stat-value">{stats.withReminders}</div>
                    <div className="stat-label">With Reminders</div>
                </div>
                <div className="stat-card">
                    <div className="stat-value">{stats.overdue}</div>
                    <div className="stat-label">Overdue</div>
                </div>
            </section>

            {/* Note Input Section */}
            <section className="note-input-section" onKeyDown={handleKeyDown}>
                {/* Templates Toggle */}
                <div className="template-toggle" onClick={() => setShowTemplates(!showTemplates)}>
                    <span>{showTemplates ? '▼' : '▶'}</span>
                    <span>📋 Use a Template</span>
                </div>

                {showTemplates && (
                    <div className="templates-section">
                        <div className="templates-grid">
                            {NOTE_TEMPLATES.map(template => (
                                <div
                                    key={template.id}
                                    className="template-card"
                                    onClick={() => applyTemplate(template)}
                                >
                                    <div className="template-icon">{template.icon}</div>
                                    <div className="template-name">{template.name}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                <div className="input-group">
                    <label htmlFor="note-title" className="input-label">
                        {editingId ? '✏️ Edit Note Title' : '📝 Note Title'}
                    </label>
                    <input
                        id="note-title"
                        ref={titleInputRef}
                        type="text"
                        name="title"
                        value={currentNote.title}
                        onChange={handleInputChange}
                        placeholder="Enter note title..."
                        className="note-title-input"
                        autoComplete="off"
                    />
                </div>

                <div className="input-group">
                    <label htmlFor="note-content" className="input-label">
                        📄 Note Content (Markdown Supported)
                    </label>

                    {/* Markdown Toggle */}
                    <div className="markdown-toggle">
                        <button
                            type="button"
                            className={`toggle-btn ${viewMode === 'edit' ? 'active' : ''}`}
                            onClick={() => setViewMode('edit')}
                        >
                            ✏️ Edit
                        </button>
                        <button
                            type="button"
                            className={`toggle-btn ${viewMode === 'preview' ? 'active' : ''}`}
                            onClick={() => setViewMode('preview')}
                        >
                            👁️ Preview
                        </button>
                    </div>

                    {viewMode === 'edit' ? (
                        <>
                            {/* Formatting Toolbar */}
                            <div className="formatting-toolbar">
                                <button type="button" className="format-btn" onClick={() => applyFormatting('bold')} title="Bold (Ctrl+B)">
                                    <strong>B</strong>
                                </button>
                                <button type="button" className="format-btn" onClick={() => applyFormatting('italic')} title="Italic (Ctrl+I)">
                                    <em>I</em>
                                </button>
                                <button type="button" className="format-btn" onClick={() => applyFormatting('code')} title="Code">
                                    {'</>'}
                                </button>
                                <div className="format-separator"></div>
                                <button type="button" className="format-btn" onClick={() => applyFormatting('h1')} title="Heading 1">
                                    H1
                                </button>
                                <button type="button" className="format-btn" onClick={() => applyFormatting('h2')} title="Heading 2">
                                    H2
                                </button>
                                <button type="button" className="format-btn" onClick={() => applyFormatting('h3')} title="Heading 3">
                                    H3
                                </button>
                                <div className="format-separator"></div>
                                <button type="button" className="format-btn" onClick={() => applyFormatting('ul')} title="Bullet List">
                                    • List
                                </button>
                                <button type="button" className="format-btn" onClick={() => applyFormatting('checkbox')} title="Checkbox">
                                    ☑ Task
                                </button>
                            </div>

                            <textarea
                                id="note-content"
                                ref={contentInputRef}
                                name="content"
                                value={currentNote.content}
                                onChange={handleInputChange}
                                placeholder="Write your thoughts here... (Supports Markdown)"
                                className="note-content-textarea"
                            />
                        </>
                    ) : (
                        <div
                            className="markdown-preview"
                            dangerouslySetInnerHTML={{ __html: parseMarkdown(currentNote.content) }}
                        />
                    )}
                </div>

                <div className="input-row">
                    <div className="input-group">
                        <label htmlFor="note-category" className="input-label">
                            🏷️ Category
                        </label>
                        <select
                            id="note-category"
                            name="category"
                            value={currentNote.category}
                            onChange={handleInputChange}
                            className="note-select"
                        >
                            <option value="">Select category...</option>
                            {CATEGORIES.map(cat => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                    </div>

                    <div className="input-group">
                        <label htmlFor="note-color" className="input-label">
                            🎨 Color
                        </label>
                        <div className="color-picker">
                            {NOTE_COLORS.map(color => (
                                <button
                                    key={color.value}
                                    type="button"
                                    className={`color-option ${currentNote.color === color.value ? 'active' : ''}`}
                                    style={{ background: color.bg }}
                                    onClick={() => setCurrentNote(prev => ({ ...prev, color: color.value }))}
                                    title={color.name}
                                />
                            ))}
                        </div>
                    </div>
                </div>

                {/* Reminder and Due Date */}
                <div className="reminder-section">
                    <div className="input-group">
                        <label htmlFor="note-reminder" className="input-label">
                            ⏰ Reminder
                        </label>
                        <input
                            id="note-reminder"
                            type="datetime-local"
                            name="reminder"
                            value={currentNote.reminder}
                            onChange={handleInputChange}
                            className="date-input"
                        />
                    </div>

                    <div className="input-group">
                        <label htmlFor="note-due-date" className="input-label">
                            📅 Due Date
                        </label>
                        <input
                            id="note-due-date"
                            type="date"
                            name="dueDate"
                            value={currentNote.dueDate}
                            onChange={handleInputChange}
                            className="date-input"
                        />
                    </div>
                </div>

                <div className="input-group">
                    <label htmlFor="note-tags" className="input-label">
                        🔖 Tags (Press Enter to add)
                    </label>
                    <input
                        id="note-tags"
                        type="text"
                        value={tagInput}
                        onChange={(e) => setTagInput(e.target.value)}
                        onKeyDown={handleAddTag}
                        placeholder="Add tags..."
                        className="note-tag-input"
                        autoComplete="off"
                    />
                    {currentNote.tags.length > 0 && (
                        <div className="tags-container">
                            {currentNote.tags.map(tag => (
                                <span key={tag} className="tag">
                                    {tag}
                                    <button
                                        type="button"
                                        onClick={() => handleRemoveTag(tag)}
                                        className="tag-remove"
                                    >
                                        ×
                                    </button>
                                </span>
                            ))}
                        </div>
                    )}
                </div>

                <div className="input-group">
                    <label className="checkbox-label">
                        <input
                            type="checkbox"
                            checked={currentNote.isPinned}
                            onChange={(e) => setCurrentNote(prev => ({ ...prev, isPinned: e.target.checked }))}
                        />
                        <span>📌 Pin this note</span>
                    </label>
                </div>

                <div className="button-group">
                    {editingId && (
                        <button
                            className="btn btn-secondary"
                            onClick={handleCancelEdit}
                            type="button"
                        >
                            ✕ Cancel
                        </button>
                    )}
                    <button
                        className="btn btn-primary"
                        onClick={handleSaveNote}
                        type="button"
                    >
                        {editingId ? '💾 Update Note' : '➕ Add Note'}
                    </button>
                </div>

                {editingId && (
                    <p className="tip-text">
                        💡 Tip: Press Ctrl+Enter to save, Esc to cancel, Ctrl+B for bold, Ctrl+I for italic
                    </p>
                )}
            </section>

            {/* Search and Filter Section */}
            <section className="controls-section">
                <div className="search-bar">
                    <span className="search-icon">🔍</span>
                    <input
                        type="text"
                        placeholder="Search notes by title, content, or tags..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="search-input"
                    />
                </div>

                <div className="filter-controls">
                    <select
                        value={filterCategory}
                        onChange={(e) => setFilterCategory(e.target.value)}
                        className="filter-select"
                    >
                        <option value="All">All Categories</option>
                        {CATEGORIES.map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>

                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="filter-select"
                    >
                        <option value="updated">Sort by: Last Updated</option>
                        <option value="created">Sort by: Date Created</option>
                        <option value="title">Sort by: Title</option>
                    </select>
                </div>
            </section>

            {/* Notes Grid Section */}
            <section className="notes-grid-section">
                <div className="section-header">
                    <h2 className="section-title">Your Notes</h2>
                    <span className="notes-count">
                        {filteredNotes.length} {filteredNotes.length === 1 ? 'note' : 'notes'}
                        {searchQuery || filterCategory !== 'All' ? ` (filtered from ${notes.length})` : ''}
                    </span>
                </div>

                {filteredNotes.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-state-icon">📝</div>
                        <h3 className="empty-state-title">
                            {notes.length === 0 ? 'No notes yet' : 'No notes found'}
                        </h3>
                        <p className="empty-state-text">
                            {notes.length === 0
                                ? 'Start capturing your thoughts by creating your first note above'
                                : 'Try adjusting your search or filter criteria'
                            }
                        </p>
                    </div>
                ) : (
                    <div className="notes-grid">
                        {filteredNotes.map((note, index) => (
                            <NoteCard
                                key={note.id}
                                note={note}
                                onEdit={handleEditNote}
                                onDelete={handleDeleteNote}
                                onTogglePin={handleTogglePin}
                                isEditing={editingId === note.id}
                                animationDelay={index * 0.05}
                                onDragStart={handleDragStart}
                                onDragOver={handleDragOver}
                                onDrop={handleDrop}
                                isDragging={draggedNote?.id === note.id}
                            />
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}

// Note Card Component
function NoteCard({ note, onEdit, onDelete, onTogglePin, isEditing, animationDelay, onDragStart, onDragOver, onDrop, isDragging }) {
    const cardRef = useRef(null);

    useEffect(() => {
        if (cardRef.current) {
            cardRef.current.style.animationDelay = `${animationDelay}s`;
        }
    }, [animationDelay]);

    const colorConfig = NOTE_COLORS.find(c => c.value === note.color) || NOTE_COLORS[0];

    // Check if due date is overdue or upcoming
    const getDueDateStatus = () => {
        if (!note.dueDate) return null;
        const dueDate = new Date(note.dueDate);
        const today = new Date();
        const diffDays = Math.ceil((dueDate - today) / (1000 * 60 * 60 * 24));

        if (diffDays < 0) return 'overdue';
        if (diffDays <= 3) return 'upcoming';
        return 'normal';
    };

    const dueDateStatus = getDueDateStatus();

    return (
        <article
            ref={cardRef}
            className={`note-card ${isEditing ? 'editing' : ''} ${note.isPinned ? 'pinned' : ''} ${isDragging ? 'dragging' : ''}`}
            style={{
                opacity: isEditing ? 0.6 : 1,
                pointerEvents: isEditing ? 'none' : 'auto',
                background: colorConfig.bg
            }}
            draggable={!isEditing}
            onDragStart={(e) => onDragStart(e, note)}
            onDragOver={onDragOver}
            onDrop={(e) => onDrop(e, note)}
        >
            <div className="drag-handle">⋮⋮</div>
            {note.isPinned && <div className="pin-indicator">📌</div>}

            <div className="note-card-header">
                <h3 className="note-card-title">{note.title}</h3>
                {note.category && (
                    <span className="note-category">{note.category}</span>
                )}

                {/* Reminder and Due Date Badges */}
                {note.reminder && (
                    <div className="note-reminder">
                        ⏰ {new Date(note.reminder).toLocaleString()}
                    </div>
                )}
                {note.dueDate && (
                    <div className={`note-due-date ${dueDateStatus}`}>
                        📅 Due: {new Date(note.dueDate).toLocaleDateString()}
                    </div>
                )}

                <time className="note-card-date" dateTime={new Date(note.updatedAt).toISOString()}>
                    🕒 {formatDate(note.updatedAt)}
                </time>
            </div>

            <div className="note-card-content">
                {note.content || <em style={{ color: 'var(--text-muted)' }}>No content</em>}
            </div>

            {note.tags && note.tags.length > 0 && (
                <div className="note-tags">
                    {note.tags.map(tag => (
                        <span key={tag} className="note-tag">{tag}</span>
                    ))}
                </div>
            )}

            <div className="note-card-actions">
                <button
                    className="btn btn-icon-small"
                    onClick={() => onTogglePin(note.id)}
                    title={note.isPinned ? 'Unpin note' : 'Pin note'}
                >
                    {note.isPinned ? '📍' : '📌'}
                </button>
                <button
                    className="btn btn-edit"
                    onClick={() => onEdit(note)}
                    aria-label={`Edit note: ${note.title}`}
                >
                    ✏️ Edit
                </button>
                <button
                    className="btn btn-delete"
                    onClick={() => onDelete(note.id)}
                    aria-label={`Delete note: ${note.title}`}
                >
                    🗑️ Delete
                </button>
            </div>
        </article>
    );
}

// Render the app
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<NotesApp />);
