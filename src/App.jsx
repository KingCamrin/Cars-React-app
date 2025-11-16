import React from 'react';
import { Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import Home from './components/Home';
import CarsList from './components/CarsList';
import CarDetail from './components/CarDetail';
import CarForm from './components/CarForm';
import NotFound from './components/NotFound';
import ApiStatus from './components/ApiStatus';

function App() {
  return (
    <div className="App">
      <ApiStatus />
      <NavBar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cars" element={<CarsList />} />
          <Route path="/cars/:id" element={<CarDetail />} />
          <Route path="/admin/new" element={<CarForm mode="create" />} />
          <Route path="/admin/edit/:id" element={<CarForm mode="edit" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
