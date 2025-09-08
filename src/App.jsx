import React, { useState, useEffect } from "react";
import BlogCarousel from "./components/BlogCarousel";

const App = () => {
  // State management
  const [darkMode, setDarkMode] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [weather, setWeather] = useState({
    temp: 25,
    condition: "Sunny",
    icon: "☀️",
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Weather conditions for random generation
  const weatherConditions = [
    { condition: "Sunny", icon: "☀️" },
    { condition: "Cloudy", icon: "☁️" },
    { condition: "Rainy", icon: "🌧️" },
    { condition: "Snowy", icon: "❄️" },
    { condition: "Windy", icon: "💨" },
    { condition: "Stormy", icon: "⛈️" },
  ];

  // Generate random weather periodically
  useEffect(() => {
    const weatherTimer = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * weatherConditions.length);
      const randomTemp = Math.floor(Math.random() * 35); // 0-34°C
      setWeather({
        temp: randomTemp,
        condition: weatherConditions[randomIndex].condition,
        icon: weatherConditions[randomIndex].icon,
      });
    }, 30000); // Change weather every 30 seconds

    return () => clearInterval(weatherTimer);
  }, []);

  // Format date as "DD Month YYYY"
  const formatDate = (date) => {
    const options = { day: "numeric", month: "long", year: "numeric" };
    return date.toLocaleDateString("en-US", options);
  };

  // Toggle dark/light mode
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  // Toggle mobile menu
  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <div
      className={`transition-colors duration-300 ${
        darkMode ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900"
      }`}
    >
      {/* Header */}
      <header
        className={`sticky top-0 z-50 transition-colors duration-300 ${
          darkMode ? "bg-gray-800" : "bg-white"
        } shadow-md`}
      >
        <div className="container mx-auto px-4 py-3">
          <div className="flex justify-between items-center">
            <div className="text-xl font-bold">Meditation</div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-6">
              <a href="#home" className="hover:text-blue-500 transition-colors">
                Home
              </a>
              <a href="#bike" className="hover:text-blue-500 transition-colors">
                Bike
              </a>
              <a
                href="#about"
                className="hover:text-blue-500 transition-colors"
              >
                About
              </a>
              <a
                href="#contact"
                className="hover:text-blue-500 transition-colors"
              >
                Contact
              </a>
              <a
                href="#favorites"
                className="hover:text-blue-500 transition-colors"
              >
                Favorites
              </a>
            </nav>

            <div className="flex items-center space-x-4">
              {/* Mobile Navigation Toggle */}
              <button
                className="md:hidden text-xl focus:outline-none"
                onClick={toggleMobileMenu}
              >
                ☰
              </button>

              {/* Theme Toggle */}
              <button
                className="text-xl focus:outline-none"
                onClick={toggleDarkMode}
              >
                {darkMode ? "☀️" : "🌙"}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav
              className={`md:hidden fixed bg-amber-50 w-50 h-full left-0 top-9 p-3 mt-4 py-3 space-y-3 ${
                darkMode ? "bg-gray-800" : "bg-white"
              }`}
            >
              <a
                href="#home"
                className="block hover:text-blue-500 transition-colors"
                onClick={toggleMobileMenu}
              >
                Home
              </a>
              <a
                href="#bike"
                className="block hover:text-blue-500 transition-colors"
                onClick={toggleMobileMenu}
              >
                Bike
              </a>
              <a
                href="#about"
                className="block hover:text-blue-500 transition-colors"
                onClick={toggleMobileMenu}
              >
                About
              </a>
              <a
                href="#contact"
                className="block hover:text-blue-500 transition-colors"
                onClick={toggleMobileMenu}
              >
                Contact
              </a>
              <a
                href="#favorites"
                className="block hover:text-blue-500 transition-colors"
                onClick={toggleMobileMenu}
              >
                Favorites
              </a>
            </nav>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto px-4 py-8">
        <div
          className={`rounded-xl p-6 shadow-lg ${
            darkMode
              ? "bg-gradient-to-br from-gray-800 to-purple-900"
              : "bg-gradient-to-br from-blue-400 to-purple-500"
          } text-white`}
        >
          {/* Weather and Date Info */}
          <div className="flex flex-col gap-3 sm:flex-row justify-between items-start md:items-center mb-8">
            {/* Weather Display */}
            <div
              className={`flex items-center space-x-2 px-4 py-2 rounded-full ${
                darkMode
                  ? "bg-gradient-to-br from-gray-800 to-purple-900"
                  : "bg-gradient-to-br from-blue-400 to-purple-500"
              } backdrop-blur-sm mb-4 md:mb-0`}
            >
              <span className="text-2xl">{weather.icon}</span>
              <span className="font-bold">{weather.temp}°C</span>
              <span>{weather.condition}</span>
            </div>

            {/* Date and Time Display */}
            <div className="text-sm opacity-90">{formatDate(currentTime)}</div>
          </div>

          {/* Hero Title */}
          <h1 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
            Transform Your Life, One Step at a Time
          </h1>

          {/* Newest Post */}
          <BlogCarousel />
        </div>
      </main>
    </div>
  );
};

export default App;
