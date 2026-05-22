# 🎓 Uni Analyzer98 - Progressive Web App

A comprehensive Progressive Web App (PWA) for analyzing universities across India. Access previous year question papers, compare fees, check admissions, and explore courses.

## ✨ Features

### 📚 University Explorer
- Browse 6+ top universities
- Filter by type (Government, Private, Deemed)
- Sort by name, rating, or year established
- Detailed university profiles with contact info
- Bookmark your favorites

### 💰 Fee Structure Analyzer
- Compare fees across universities and courses
- Break down: Tuition, Hostel, Other fees
- Sort by total or tuition cost
- Scholarship availability info
- Average fee calculations

### 📄 Previous Year Question Papers
- 15+ question papers available
- Filter by university, year, and difficulty
- Download papers with one click
- Categorized by semester and subject
- Difficulty levels: Easy, Medium, Hard

### 🎓 Admission Information
- Cutoff scores for different courses
- Eligibility criteria and requirements
- Application deadlines
- Exam requirements (JEE, CAT, Merit, etc.)
- Eligibility percentage requirements

### 🔖 Bookmarking System
- Save universities for later
- Persistent storage using localStorage
- Quick access to bookmarks
- Quick counter in navbar

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite (Lightning fast ⚡)
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Routing**: React Router v6
- **Icons**: Lucide React
- **Storage**: LocalStorage + IndexedDB ready
- **PWA**: Service Worker + Web App Manifest

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.tsx           # Navigation bar
│   └── UniversityCard.tsx   # University card component
├── pages/
│   ├── Home.tsx             # Landing page
│   ├── Universities.tsx     # Browse universities
│   ├── Fees.tsx             # Fee comparison
│   ├── Papers.tsx           # Question papers
│   ├── Admissions.tsx       # Admission info
│   └── Bookmarks.tsx        # Saved universities
├── services/
│   ├── indexedDB.ts        # IndexedDB for offline
│   └── firebase.ts         # Firebase config (optional)
├── store/
│   └── bookmarkStore.ts    # Zustand bookmarks store
├── types/
│   └── index.ts            # TypeScript interfaces
├── data/
│   └── mockData.ts         # Mock data (6 universities)
├── App.tsx                 # Main app component
├── main.tsx                # Entry point
└── index.css               # Tailwind + animations
```

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm/yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/Chiranjitbairagi784125/Uni-Analyzer98.git
cd Uni-Analyzer98

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will open at `http://localhost:3000` 🎉

### Building for Production

```bash
# Build optimized bundle
npm run build

# Preview production build
npm run preview
```

## 📱 PWA Features

- ✅ **Installable** - Install on home screen like native app
- ✅ **Offline Support** - Service Worker caching
- ✅ **Responsive Design** - Works on all devices
- ✅ **Fast Loading** - Optimized bundle with Vite
- ✅ **App Manifest** - Standalone display mode
- ✅ **Icons** - Custom app icons for all screen sizes

## 📊 Mock Data

The app comes with comprehensive mock data:

- **6 Universities**: IIT Delhi, Delhi University, Symbiosis, Manipal, BHU, BITS Pilani
- **10 Courses**: Various Bachelor's and Master's programs
- **7 Fee Structures**: Complete fee breakdowns
- **5 Question Papers**: Sample papers across subjects
- **5 Admission Info**: Detailed admission requirements

## 🔐 Environment Setup (Optional)

For Firebase integration, create a `.env.local` file:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

## 🚀 Deployment

### Deploy to Vercel

```bash
npm i -g vercel
vercel
```

### Deploy to Netlify

```bash
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```

### Deploy to Firebase Hosting

```bash
npm i -g firebase-tools
firebase init
firebase deploy
```

## 📈 Future Enhancements

- [ ] User authentication
- [ ] Backend database (Firebase/Firestore)
- [ ] Admin panel for data management
- [ ] Upload and share question papers
- [ ] User reviews and ratings
- [ ] Advanced search and filters
- [ ] Dark mode
- [ ] Multi-language support
- [ ] Push notifications
- [ ] Analytics integration

## 🤝 Contributing

Contributions are welcome! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## 📝 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Built with ❤️ by Chiranjitbairagi784125

## 🙏 Acknowledgments

- React team for amazing UI library
- Tailwind CSS for styling
- Vite for blazing fast builds
- All contributors and users

---

**Start exploring universities today! 🚀**

Visit the live app: [Uni Analyzer98](https://uni-analyzer98.vercel.app) (when deployed)
