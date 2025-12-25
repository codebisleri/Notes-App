# ✨ Notes App - Premium Edition

A beautiful, feature-rich notes application built with React that allows you to capture, organize, and manage your thoughts with style and power.

## 🚀 Features

### Core Functionality
- **Create Notes**: Add new notes with titles and content
- **Edit Notes**: Modify existing notes seamlessly
- **Delete Notes**: Remove notes you no longer need with confirmation
- **Persistent Storage**: All notes are saved in localStorage and persist across sessions
- **Auto-Focus**: Smart input focus management using useRef

### 🎨 Organization & Customization
- **Categories**: Organize notes with predefined categories (Personal, Work, Ideas, Todo, Important)
- **Tags**: Add multiple tags to notes for better organization
- **Color Coding**: Choose from 7 beautiful color themes for each note
- **Pin Notes**: Pin important notes to keep them at the top
- **Sorting Options**: Sort by last updated, date created, or title

### 🔍 Search & Filter
- **Smart Search**: Search notes by title, content, or tags
- **Category Filter**: Filter notes by category
- **Real-time Results**: Instant filtering as you type

### 🌓 Themes & Appearance
- **Dark/Light Mode**: Toggle between beautiful dark and light themes
- **Premium UI**: Glassmorphism effects and smooth animations
- **Responsive Design**: Works beautifully on all screen sizes
- **Custom Colors**: Each note can have its own color theme

### 📥 Import/Export
- **Export Notes**: Download all your notes as JSON backup
- **Import Notes**: Restore notes from JSON backup files
- **Data Portability**: Easy migration and backup

### ✨ NEW PREMIUM FEATURES

#### 📝 Rich Text Editor
- **Formatting Toolbar**: Quick access to text formatting options
- **Bold, Italic, Code**: Format your text with keyboard shortcuts
- **Headers**: H1, H2, H3 support for structured content
- **Lists**: Bullet lists and task lists with checkboxes
- **Keyboard Shortcuts**: Ctrl+B for bold, Ctrl+I for italic

#### 🎯 Markdown Support
- **Live Preview**: Toggle between edit and preview modes
- **Full Markdown**: Support for headers, bold, italic, code, links
- **Task Lists**: Create interactive checkboxes with `- [ ]`
- **Code Blocks**: Inline code and code blocks
- **Blockquotes**: Beautiful styled quotes

#### 🎨 Note Templates
- **6 Pre-built Templates**: Blank, Meeting, To-Do, Idea, Journal, Project
- **Quick Start**: One-click template application
- **Customizable**: Edit templates to fit your needs
- **Professional Layouts**: Structured formats for different use cases

#### 🔄 Drag and Drop
- **Reorder Notes**: Drag notes to reorder them
- **Visual Feedback**: See drag handles on hover
- **Smooth Animations**: Fluid drag and drop experience
- **Intuitive**: Natural interaction for organization

#### ⏰ Reminders & Due Dates
- **Set Reminders**: Add date and time reminders to notes
- **Due Dates**: Track deadlines with visual indicators
- **Status Badges**: Color-coded badges for upcoming/overdue items
- **Overdue Animation**: Pulsing animation for overdue tasks

#### 📊 Statistics Dashboard
- **Total Notes**: See your note count at a glance
- **Pinned Count**: Track how many notes are pinned
- **Reminders**: Count of notes with reminders
- **Overdue Tasks**: Quick view of overdue items

### ⌨️ Keyboard Shortcuts
- `Ctrl/Cmd + Enter` to save notes
- `Esc` to cancel editing
- `Enter` in tag input to add tags
- `Ctrl/Cmd + B` for bold formatting
- `Ctrl/Cmd + I` for italic formatting

## 🛠️ Technologies Used

- **React 18**: Using hooks (useState, useEffect, useRef)
- **Vanilla CSS**: Custom design system with CSS variables
- **localStorage API**: For data persistence
- **Google Fonts**: Inter font family for premium typography
- **File API**: For import/export functionality
- **Drag and Drop API**: For note reordering
- **Markdown Parser**: Custom lightweight markdown implementation

## 📦 Project Structure

```
Notes App/
├── index.html              # Original version HTML
├── index-enhanced.html     # Premium version HTML (NEW)
├── styles.css              # Complete styling with all features
├── app.js                  # Original React application
├── app-enhanced.js         # Premium version with all features (NEW)
└── README.md               # Project documentation
```

## 🎯 How to Run

### Option 1: Direct File Access
1. **Open the premium version**:
   - Navigate to the project folder
   - Open `index-enhanced.html` in your web browser

2. **Or use the original version**:
   - Open `index.html` for the basic version

### Option 2: Local Server (Recommended)
```bash
# If you have Python installed
python -m http.server 8000

# Or if you have Node.js with npx
npx serve
```

3. **Access the app**:
   - Premium version: `http://localhost:8000/index-enhanced.html`
   - Original version: `http://localhost:8000/index.html`

## 💡 Usage Guide

### Creating a Note
1. Enter a title in the "Note Title" field
2. Write your content using the rich text editor
3. Use the formatting toolbar for styling
4. Toggle to preview mode to see rendered markdown
5. (Optional) Select a category from the dropdown
6. (Optional) Choose a color theme
7. (Optional) Add tags by typing and pressing Enter
8. (Optional) Set a reminder or due date
9. (Optional) Check "Pin this note" to keep it at the top
10. Click "➕ Add Note" or press `Ctrl+Enter`

### Using Templates
1. Click "📋 Use a Template" to expand template options
2. Choose from 6 pre-built templates:
   - **Blank**: Start from scratch
   - **Meeting**: Structure for meeting notes
   - **To-Do**: Task list with checkboxes
   - **Idea**: Capture and develop ideas
   - **Journal**: Daily journal entry
   - **Project**: Project planning template
3. Template content will populate the editor
4. Customize as needed

### Rich Text Formatting
1. Select text in the editor
2. Click formatting buttons or use keyboard shortcuts:
   - **B** for bold (Ctrl+B)
   - **I** for italic (Ctrl+I)
   - **</>** for inline code
   - **H1, H2, H3** for headers
   - **• List** for bullet points
   - **☑ Task** for checkboxes

### Markdown Preview
1. Write content using markdown syntax
2. Click "👁️ Preview" to see rendered output
3. Switch back to "✏️ Edit" to continue editing
4. Supported markdown:
   - `# Header 1`, `## Header 2`, `### Header 3`
   - `**bold**`, `*italic*`
   - `` `code` ``
   - `- list item`
   - `- [ ] task` or `- [x] completed task`
   - `[link text](url)`

### Drag and Drop Reordering
1. Hover over a note to see the drag handle (⋮⋮)
2. Click and drag the note to a new position
3. Drop it where you want it in the grid
4. Notes will automatically reorder

### Setting Reminders and Due Dates
1. In the note editor, find the "⏰ Reminder" field
2. Click to set a date and time
3. Set a "📅 Due Date" if needed
4. Notes with reminders show a yellow badge
5. Due dates show color-coded status:
   - **Green**: More than 3 days away
   - **Red**: Overdue (with pulsing animation)

### Editing a Note
1. Click the "✏️ Edit" button on any note card
2. The note content will populate the input fields
3. Make your changes
4. Click "💾 Update Note" or press `Ctrl+Enter`
5. Click "✕ Cancel" or press `Esc` to cancel editing

### Deleting a Note
1. Click the "🗑️ Delete" button on any note card
2. Confirm the deletion in the popup dialog

### Searching Notes
1. Type in the search bar at the top
2. Search works across titles, content, and tags
3. Results update in real-time

### Filtering & Sorting
1. Use the category dropdown to filter by category
2. Use the sort dropdown to change sort order
3. Combine with search for powerful filtering

### Pinning Notes
1. Check "Pin this note" when creating/editing
2. Or click the 📌 button on any note card
3. Pinned notes always appear first

### Themes
1. Click the ☀️/🌙 button in the header
2. Toggle between dark and light modes
3. Your preference is saved automatically

### Export/Import
1. Click 📥 to export all notes as JSON
2. Click 📤 to import notes from a JSON file
3. Imported notes are added to existing notes

### Statistics Dashboard
- View at the top of the app
- **Total Notes**: Your complete note count
- **Pinned**: Number of pinned notes
- **With Reminders**: Notes that have reminders set
- **Overdue**: Tasks past their due date

## 🎨 Design Features

- **Dual Themes**: Beautiful dark and light modes
- **Glassmorphism**: Modern frosted glass effect on cards
- **Smooth Animations**: Fade-in, slide-up, scale, and bounce effects
- **Gradient Accents**: Beautiful purple-indigo gradients
- **Hover Effects**: Interactive feedback on all clickable elements
- **Custom Scrollbars**: Styled scrollbars for better aesthetics
- **Responsive Grid**: Automatically adjusts to screen size
- **Color Coding**: Visual organization with 7 color themes
- **Drag Feedback**: Visual indicators during drag operations
- **Status Badges**: Color-coded reminder and due date indicators
- **Pulsing Animations**: Attention-grabbing for overdue items

## 🔧 React Hooks Used

### useState
- Manages the list of notes
- Tracks current note being edited
- Handles form input state
- Manages search query and filters
- Controls theme state
- Tracks tags and categories
- Manages view mode (edit/preview)
- Handles drag state
- Controls template visibility

### useEffect
- Loads notes from localStorage on mount
- Saves notes to localStorage on every change
- Sets initial focus on title input
- Manages theme persistence
- Updates animation delays

### useRef
- References to title and content input fields
- Enables programmatic focus management
- Improves user experience with smart focus
- Used for note card animation delays

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above (multi-column grid)
- **Tablet**: 768px - 1199px (responsive grid)
- **Mobile**: Below 768px (single-column grid)

## 🎯 Implemented Features

✅ Add notes with title and content  
✅ Edit existing notes  
✅ Delete notes with confirmation  
✅ localStorage persistence  
✅ useRef for input focus management  
✅ useState for state management  
✅ Premium UI with animations  
✅ Responsive design  
✅ Keyboard shortcuts  
✅ Empty state handling  
✅ Timestamp tracking  
✅ Auto-scroll to form when editing  
✅ Search functionality  
✅ Category organization  
✅ Tag system  
✅ Color coding (7 themes)  
✅ Export/Import (JSON)  
✅ Dark/Light theme toggle  
✅ Note pinning  
✅ Multiple sorting options  
✅ Advanced filtering  
✅ **Rich text editor with formatting toolbar** ⭐ NEW  
✅ **Markdown support with live preview** ⭐ NEW  
✅ **Drag and drop reordering** ⭐ NEW  
✅ **Note templates (6 types)** ⭐ NEW  
✅ **Reminders and due dates** ⭐ NEW  
✅ **Statistics dashboard** ⭐ NEW  
✅ **Enhanced keyboard shortcuts** ⭐ NEW  

## 🌟 Future Enhancements

- Cloud sync with backend
- Collaborative editing
- Note sharing with public links
- Voice notes
- Image attachments
- PDF export
- Advanced search with filters
- Note versioning/history
- Custom templates
- Browser extension
- Mobile apps (iOS/Android)
- Encryption for sensitive notes

## 📄 License

This project is open source and available for educational purposes.

## 👨‍💻 Author

Built with ❤️ using React and modern web technologies.

---

**Enjoy your premium note-taking experience! ✨**

## 🆕 What's New in Premium Edition

### Version 2.0 - Premium Features
- ✨ Rich text editor with formatting toolbar
- 📝 Full markdown support with live preview
- 🎨 6 professional note templates
- 🔄 Drag and drop note reordering
- ⏰ Reminders and due dates with visual indicators
- 📊 Statistics dashboard
- ⌨️ Enhanced keyboard shortcuts (Ctrl+B, Ctrl+I)
- 🎯 Improved user experience
- 💎 Premium animations and interactions

### How to Switch Versions
- **Premium Version**: Open `index-enhanced.html`
- **Original Version**: Open `index.html`

Both versions share the same localStorage, so your notes are preserved!
