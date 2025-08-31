# NZHC UMF MGO - React Project

A responsive React application implementing a modern UI/UX design with nested checkbox functionality.

## 🚀 Features

### Task 1: Responsive Layout Implementation
- **Mobile-first responsive design** with breakpoints at 768px and 1024px
- **Navigation bar** with hamburger menu for mobile devices
- **Hero section** with gradient backgrounds and responsive grid layout
- **Features section** with adaptive grid (1 column mobile → 2 columns tablet → 4 columns desktop)
- **Modern UI components** with hover effects and smooth transitions
- **Accessibility features** including keyboard navigation and focus management

### Task 2: Nested Checkbox Component
- **Select All functionality** - checks/unchecks all categories and items
- **Parent category checkboxes** with automatic child selection
- **Indeterminate state** for parent categories when some children are selected
- **Real-time status updates** showing current selection state
- **Tree-like data structure** managing nested levels efficiently

## 🛠️ Tech Stack

- **React 18** - Modern React with hooks
- **CSS3** - Custom responsive styling with Flexbox and Grid
- **Mobile-first approach** - Responsive design starting from mobile devices
- **Accessibility** - WCAG compliant with proper contrast and keyboard navigation

## 📱 Responsive Breakpoints

- **Mobile**: < 768px (single column layout)
- **Tablet**: 768px - 1023px (2-column grid for features)
- **Desktop**: ≥ 1024px (multi-column layouts)

## 🎯 Checkbox Logic

### Select All Behavior
- ✅ **Checked**: All categories and items are selected
- ❌ **Unchecked**: All categories and items are deselected

### Parent Category Behavior
- ✅ **Checked**: All child items are selected
- ❌ **Unchecked**: All child items are deselected
- ⚠️ **Indeterminate**: Some (but not all) child items are selected

### Child Item Behavior
- Automatically updates parent category state
- Maintains proper indeterminate states
- Propagates changes upward through the hierarchy

## 🚀 Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd datavicci_assignment
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App (one-way operation)

## 🧪 Testing the Checkbox Component

1. **Select All Test**
   - Check "Select All" → Verify all items are selected
   - Uncheck "Select All" → Verify all items are deselected

2. **Parent Category Test**
   - Check "Fruits" → Verify all fruits are selected
   - Uncheck "Fruits" → Verify all fruits are deselected

3. **Mixed Selection Test**
   - Select some fruits (e.g., Apple & Banana)
   - Verify "Fruits" shows indeterminate state (⚠️)
   - Select remaining fruits → Verify "Fruits" becomes fully checked

4. **Status Display**
   - Monitor the status section at the bottom
   - Verify real-time updates as you interact with checkboxes

## 🎨 Design Features

- **Gradient backgrounds** with modern color schemes
- **Smooth animations** and hover effects
- **Card-based layouts** with subtle shadows
- **Consistent spacing** using CSS Grid and Flexbox
- **Typography hierarchy** with proper font weights and sizes

## ♿ Accessibility Features

- **Keyboard navigation** support
- **Focus management** with visible outlines
- **Semantic HTML** structure
- **ARIA labels** and proper form associations
- **High contrast mode** support
- **Reduced motion** preferences respected

## 📱 Mobile Experience

- **Touch-friendly** button sizes
- **Hamburger navigation** menu
- **Optimized spacing** for small screens
- **Responsive typography** scaling
- **Gesture-friendly** interactions

## 🔧 Customization

The project uses CSS custom properties and modular components, making it easy to:
- Change color schemes
- Modify breakpoints
- Adjust spacing and typography
- Add new features and components

## 📄 License

This project is created for the Datavicci assignment and demonstrates modern React development practices with responsive design principles.

## 🤝 Contributing

Feel free to submit issues, feature requests, or pull requests to improve the project.

---

**Built with ❤️ using React and modern web technologies**
