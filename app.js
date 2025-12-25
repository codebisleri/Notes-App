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
        isPinned: false
    });
    const [editingId, setEditingId] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [filterCategory, setFilterCategory] = useState('All');
    const [sortBy, setSortBy] = useState('updated'); // updated, created, title
    const [theme, setTheme] = useState('dark');
    const [tagInput, setTagInput] = useState('');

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
            isPinned: false
        });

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
            isPinned: note.isPinned || false
        });
        setEditingId(note.id);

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
                    isPinned: false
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
            isPinned: false
        });
        setEditingId(null);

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

    return (
        <div className="app-container">
            {/* Header */}
            <header className="app-header">
                <div className="header-content">
                    <div>
                        <h1 className="app-title">✨ Notes App</h1>
                        <p className="app-subtitle">Capture your thoughts, organize your ideas</p>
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

            {/* Note Input Section */}
            <section className="note-input-section" onKeyDown={handleKeyDown}>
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
                        📄 Note Content
                    </label>
                    <textarea
                        id="note-content"
                        ref={contentInputRef}
                        name="content"
                        value={currentNote.content}
                        onChange={handleInputChange}
                        placeholder="Write your thoughts here..."
                        className="note-content-textarea"
                    />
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
                        💡 Tip: Press Ctrl+Enter to save, Esc to cancel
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
                            />
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}

// Note Card Component
function NoteCard({ note, onEdit, onDelete, onTogglePin, isEditing, animationDelay }) {
    const cardRef = useRef(null);

    useEffect(() => {
        if (cardRef.current) {
            cardRef.current.style.animationDelay = `${animationDelay}s`;
        }
    }, [animationDelay]);

    const colorConfig = NOTE_COLORS.find(c => c.value === note.color) || NOTE_COLORS[0];

    return (
        <article
            ref={cardRef}
            className={`note-card ${isEditing ? 'editing' : ''} ${note.isPinned ? 'pinned' : ''}`}
            style={{
                opacity: isEditing ? 0.6 : 1,
                pointerEvents: isEditing ? 'none' : 'auto',
                background: colorConfig.bg
            }}
        >
            {note.isPinned && <div className="pin-indicator">📌</div>}

            <div className="note-card-header">
                <h3 className="note-card-title">{note.title}</h3>
                {note.category && (
                    <span className="note-category">{note.category}</span>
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
