# EEG Interpretation Training Platform

A comprehensive web-based teaching application for neurology residents to learn EEG interpretation, artifact recognition, and basic EEG navigation.

![EEG Teaching Platform](https://img.shields.io/badge/React-18-blue) ![Vite](https://img.shields.io/badge/Vite-5-purple) ![License](https://img.shields.io/badge/license-MIT-green)

## 🎯 Features

### Interactive EEG Viewer
- Real-time canvas-based waveform rendering
- 10-second epoch display with navigation
- Dynamic channel labeling
- Amplitude scale reference

### Multiple Montage Support
- **Longitudinal Bipolar** - Anterior-posterior chains
- **Referential (Average)** - Common average reference
- **Transverse Bipolar** - Left-right comparisons

### Adjustable Display Controls
- **Sensitivity**: 10-200 µV/mm amplitude adjustment
- **Low-pass filter**: 0.1-5 Hz
- **High-pass filter**: 15-120 Hz
- Time navigation (Previous/Next epochs)

### Comprehensive Teaching Modules
1. **EEG Basics** - Foundation concepts and 10-20 system
2. **Eye Blink Artifact** - Frontal predominant artifacts
3. **Lateral Eye Movement** - Horizontal eye tracking
4. **Muscle Artifact** - High-frequency EMG contamination
5. **Electrode Artifact** - Technical issues and troubleshooting
6. **ECG Artifact** - Cardiac contamination recognition
7. **Chewing Artifact** - Mastication patterns

### Learning Features
- Simulated EEG with realistic artifact injection
- Detailed explanations for each artifact type
- Key features checklist for pattern recognition
- Interactive quiz questions with immediate feedback
- Progress tracking across all modules
- Module completion badges

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Git

### Installation

1. **Clone or extract the repository**
```bash
cd eeg-teaching-vite
```

2. **Install dependencies**
```bash
npm install
```

3. **Run development server**
```bash
npm run dev
```

4. **Open in browser**
Navigate to `http://localhost:5173`

## 📦 Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## 🌐 Deploying to GitHub Pages

### Option 1: Using the deploy script (Recommended)

1. **Update `vite.config.js`** with your repository name:
```javascript
export default defineConfig({
  plugins: [react()],
  base: '/YOUR-REPO-NAME/', // Replace with your actual repo name
})
```

2. **Deploy**:
```bash
npm run deploy
```

This will build the app and push it to the `gh-pages` branch.

### Option 2: Manual GitHub Pages Setup

1. **Build the project**:
```bash
npm run build
```

2. **Create a new GitHub repository** named `EEG_Teaching` (or your preferred name)

3. **Initialize and push**:
```bash
git init
git add .
git commit -m "Initial commit: EEG Teaching Platform"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/EEG_Teaching.git
git push -u origin main
```

4. **Enable GitHub Pages**:
   - Go to repository Settings → Pages
   - Source: Deploy from a branch
   - Branch: Select `gh-pages` and `/root`
   - Click Save

5. **Deploy using gh-pages**:
```bash
npm run deploy
```

Your app will be live at: `https://YOUR-USERNAME.github.io/EEG_Teaching/`

## 📁 Project Structure

```
eeg-teaching-vite/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Header with progress tracking
│   │   ├── Sidebar.jsx         # Module selection and controls
│   │   ├── EEGViewer.jsx       # Canvas-based EEG display
│   │   └── LearningPanel.jsx   # Content and quiz interface
│   ├── data/
│   │   ├── modules.js          # Teaching module content
│   │   └── montages.js         # EEG montage configurations
│   ├── utils/
│   │   └── eegGenerator.js     # EEG waveform generation
│   ├── styles/
│   │   └── App.css             # Main stylesheet
│   ├── App.jsx                 # Main app component
│   ├── main.jsx                # React entry point
│   └── index.css               # Global styles
├── public/                     # Static assets
├── package.json                # Dependencies and scripts
├── vite.config.js             # Vite configuration
└── README.md                  # This file
```

## 🎨 Customization

### Adding New Artifact Modules

Edit `src/data/modules.js`:

```javascript
{
  id: 'new-artifact',
  title: 'New Artifact Type',
  badge: 'Common/Uncommon',
  description: 'Brief description',
  content: {
    title: 'Full Title',
    text: 'Detailed explanation...',
    features: [
      'Feature 1',
      'Feature 2',
    ],
    quiz: {
      question: 'Quiz question?',
      options: ['Option 1', 'Option 2', 'Option 3', 'Option 4'],
      correct: 1 // Index of correct answer
    }
  },
  artifactType: 'new-artifact' // For waveform generation
}
```

### Modifying EEG Generation

Edit `src/utils/eegGenerator.js` to add custom artifact patterns.

### Styling Changes

All styles are in `src/styles/App.css` using CSS custom properties for easy theming.

## 🛠️ Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run deploy` - Build and deploy to GitHub Pages

### Technology Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Canvas API** - EEG waveform rendering
- **CSS3** - Styling with custom properties
- **GitHub Pages** - Hosting

## 📝 Usage Guide

1. **Select a Module** - Click on any module in the sidebar to begin
2. **Adjust Controls** - Modify montage, sensitivity, and filters
3. **Navigate Epochs** - Use Prev/Next buttons to scroll through data
4. **Study Features** - Review the key characteristics listed
5. **Take Quiz** - Test your knowledge with interactive questions
6. **Track Progress** - Watch your completion status in the header

## 🤝 Contributing

This is an educational tool for neurology residents. Suggestions for improvements or additional modules are welcome!

## 📄 License

MIT License - Feel free to use and modify for educational purposes.

## 👨‍⚕️ Author

**Dr. Yasir Elsherif**  
Neurologist, Staten Island University Hospital, Northwell Health  
Department of Neurology

---

**For Residents**: This platform is designed to supplement your clinical EEG training. Always correlate findings with clinical context and consult with attending physicians.
