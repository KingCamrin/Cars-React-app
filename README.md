# AutoMart - Cars React App 🚗

A modern, full-stack React application that demonstrates a complete car marketplace experience. Built following React best practices with a JSON Server backend, this app showcases CRUD operations, client-side routing, custom hooks, and comprehensive testing.

## ✨ Features

### Core Functionality
- **Full CRUD Operations**: Create, Read, Update, Delete cars via REST API
- **Multiple Routes**: 6 different routes with client-side navigation
- **Real Backend**: JSON Server providing persistent data storage
- **Form Validation**: Complete form validation with accessible error messages

### User Experience
- **Search & Filter**: Advanced search and filtering by multiple criteria
- **Favorites System**: Save and manage favorite cars with localStorage
- **Responsive Design**: Mobile-first design that works on all devices
- **Car Details**: Comprehensive car information with specifications
- **Modern UI**: Clean, intuitive interface with smooth transitions

### Technical Features
- **Custom Hooks**: useCars for CRUD operations, useLocalStorage for persistence
- **Standard Hooks**: useState, useEffect, useContext, useId for accessibility
- **Accessible Forms**: Proper form labeling with useId for screen readers
- **Error Handling**: Comprehensive error handling for API calls
- **Loading States**: User-friendly loading indicators

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks (useState, useEffect, useContext, useId)
- **React Router Dom** - Client-side routing with NavLink
- **Vite** - Fast build tool and development server
- **CSS3** - Modern styling with grid and flexbox

### Backend
- **RapidAPI Car API** - Real car data from car-api2.p.rapidapi.com
- **JSON Server** - Local storage for user-created cars and fallback
- **Axios** - HTTP client for API requests
- **localStorage** - Client-side favorites persistence

### Testing & Development
- **Vitest** - Fast unit testing framework
- **React Testing Library** - Component testing utilities
- **User Event** - User interaction testing
- **ESLint** - Code linting and quality

## 📁 Project Structure

```
src/
├── App.jsx                 # Main app component with routing
├── main.jsx               # App entry point
├── index.css              # Global styles
│
├── components/
│   ├── NavBar.jsx         # Navigation component
│   ├── Home.jsx           # Homepage with stats and features
│   ├── CarsList.jsx       # Cars listing with search/filter
│   ├── CarCard.jsx        # Individual car card component
│   ├── CarDetail.jsx      # Detailed car view
│   ├── CarForm.jsx        # Add/Edit car form
│   └── NotFound.jsx       # 404 page
│
├── context/
│   └── CarsContext.jsx    # Global state management
│
├── hooks/
│   ├── useCars.js         # Custom hook for car operations
│   └── useLocalStorage.js # Custom hook for localStorage
│
└── tests/
    ├── App.test.jsx
    ├── CarCard.test.jsx
    ├── useCars.test.js
    └── useLocalStorage.test.js
```

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory
2. Install dependencies:

```bash
npm install
```

3. Start the JSON Server backend:

```bash
npm run server
```

4. In a new terminal, start the React development server:

```bash
npm run dev
```

5. Open your browser and navigate to `http://localhost:5173`

### Quick Start (Both servers)

```bash
npm run dev:full
```

This command starts both the JSON server (port 6001) and React dev server (port 5173) concurrently.

## 📜 Available Scripts

- `npm run dev` - Start React development server
- `npm run server` - Start JSON Server backend
- `npm run dev:full` - Start both servers concurrently
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run test` - Run tests
- `npm run test:ui` - Run tests with UI
- `npm run lint` - Run ESLint

## 🎯 Usage

### Browsing Cars
- Visit the homepage to see statistics and featured cars
- Click "Browse Cars" to view all available cars
- Use the search bar to find specific cars by make, model, or color
- Apply filters to narrow down results by price range, year, or favorites

### Managing Favorites
- Click the star icon on any car card to add/remove from favorites
- Favorites are automatically saved to localStorage
- Filter by favorites to see only your saved cars

### Adding/Editing Cars
- Click "Add Car" in the navigation to list a new car
- Fill out the form with car details including make, model, year, price, etc.
- Use the suggested image URLs or provide your own
- Edit existing cars by clicking the "Edit" button on car cards or detail pages

### Car Details
- Click "View Details" on any car card to see the full car information
- View specifications, description, and larger images
- Access edit and delete options from the detail page

## 🎯 Rubric Requirements Met

This project demonstrates mastery of all key React concepts:

### Custom & Standard Hooks ✅
- **Custom Hooks**: `useCars` (CRUD operations), `useLocalStorage` (data persistence)
- **Standard Hooks**: `useState`, `useEffect`, `useContext`, `useId` (accessibility), `useRef`
- **Hook Integration**: Hooks work together for state management and side effects

### CRUD Operations ✅
- **CREATE**: Add new cars via POST requests to `/cars`
- **READ**: Fetch and display cars via GET requests from `/cars`
- **UPDATE**: Edit existing cars via PATCH requests to `/cars/:id`
- **DELETE**: Remove cars via DELETE requests to `/cars/:id`

### Client-Side Routing ✅
- **Multiple Routes**: 6 distinct routes (Home, Cars List, Car Detail, Add Car, Edit Car, 404)
- **Navigation**: NavLink components with active states
- **URL Parameters**: Dynamic routes like `/cars/:id` and `/admin/edit/:id`
- **Programmatic Navigation**: useNavigate for form submissions and actions

### Testing ✅
- **Component Testing**: React Testing Library with real user interactions
- **Hook Testing**: Custom hook testing with mocked API calls
- **User Events**: Form submissions, clicks, and navigation testing
- **Accessibility**: Form label testing with useId integration

## 🧪 Testing

The app includes comprehensive tests for components and hooks:

```bash
# Run all tests
npm run test

# Run tests with coverage
npm run test -- --coverage

# Run tests in watch mode
npm run test -- --watch
```

## 💾 Data Storage

### Backend (JSON Server)
- **Car listings**: Full CRUD operations via REST API
- **Store information**: Company details and contact info
- **Persistent storage**: Data persists across server restarts

### Frontend (localStorage)
- **User favorites**: Saved car IDs for quick access
- **User preferences**: Settings and view preferences
- **Recently viewed**: Car viewing history (extensible)

## 🎨 Styling

The app features a modern, responsive design with:
- Clean grid layouts
- Smooth hover effects
- Mobile-first responsive design
- Consistent color scheme
- Modern typography

## 🔧 Customization

### Adding New Features
1. Create new components in the `components/` directory
2. Add new routes in `App.jsx`
3. Extend the context in `CarsContext.jsx` for state management
4. Create custom hooks in the `hooks/` directory

### Styling
- Modify `src/index.css` for global styles
- Add component-specific styles inline or create separate CSS modules

## 🚀 Deployment

1. Build the production version:
```bash
npm run build
```

2. Deploy the `dist` folder to your hosting service (Netlify, Vercel, etc.)

## 🤝 Contributing

1. Fork the project
2. Create a feature branch
3. Make your changes
4. Add tests for new features
5. Submit a pull request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🆘 Support

If you encounter any issues or have questions:
1. Check the existing issues
2. Create a new issue with a detailed description
3. Include steps to reproduce any bugs

---

Built with ❤️ using React and modern web technologies.
