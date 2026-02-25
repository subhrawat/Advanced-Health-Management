import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

  const WEATHER_KEY = "336465713388af300ee0afb2da239955";
  const RECIPE_KEY = "aea2229bf32e424aa7d3072ca62be25d";

  const [city, setCity] = useState("Delhi");
  const [weather, setWeather] = useState(null);
  const [weatherLoading, setWeatherLoading] = useState(false);

  const [food, setFood] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [recipeLoading, setRecipeLoading] = useState(false);

  const [medicineQuery, setMedicineQuery] = useState("");
  const [medicine, setMedicine] = useState([]);
  const [medicineLoading, setMedicineLoading] = useState(false);

  // WEATHER
  const searchWeather = () => {
    if (!city) return;
    setWeatherLoading(true);

    axios
      .get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${WEATHER_KEY}&units=metric`
      )
      .then((res) => setWeather(res.data))
      .catch(() => setWeather(null))
      .finally(() => setWeatherLoading(false));
  };

  useEffect(() => {
    searchWeather();
  }, []);

  // RECIPES
  const searchRecipes = () => {
    if (!food) return;
    setRecipeLoading(true);

    axios
      .get(
        `https://api.spoonacular.com/recipes/complexSearch?query=${food}&number=6&apiKey=${RECIPE_KEY}`
      )
      .then((res) => setRecipes(res.data.results))
      .catch(() => setRecipes([]))
      .finally(() => setRecipeLoading(false));
  };

  // MEDICINE
  const searchMedicine = () => {
    if (!medicineQuery) return;
    setMedicineLoading(true);

    axios
      .get(
        `https://api.fda.gov/drug/label.json?search=openfda.brand_name:${medicineQuery}&limit=3`
      )
      .then((res) => setMedicine(res.data.results))
      .catch(() => setMedicine([]))
      .finally(() => setMedicineLoading(false));
  };

  return (
    <div className="app">

      <nav className="navbar">
        <div className="logo">Smart Health</div>
      </nav>

      <header className="hero">
        <h1>Advanced Health Intelligence</h1>
        <p>Weather • Nutrition • Medicine Insights</p>
      </header>

      <div className="container">

        {/* WEATHER */}
        <section className="glass-card">
          <h2>🌤 Weather</h2>

          <div className="search">
            <input
              value={city}
              onChange={(e) => setCity(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && searchWeather()}
              placeholder="Enter city"
            />
            <button onClick={searchWeather}>Search</button>
          </div>

          {weatherLoading && <div className="loader"></div>}

          {weather && !weatherLoading && (
            <div className="weather-box">
              <img
                src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                alt=""
              />
              <div>
                <h3>{weather.name}</h3>
                <p>{weather.main.temp} °C</p>
                <span>{weather.weather[0].main}</span>
              </div>
            </div>
          )}
        </section>

        {/* RECIPES */}
        <section className="glass-card">
          <h2>🍽 Recipes</h2>

          <div className="search">
            <input
              value={food}
              onChange={(e) => setFood(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && searchRecipes()}
              placeholder="Search food..."
            />
            <button onClick={searchRecipes}>Search</button>
          </div>

          {recipeLoading && <div className="loader"></div>}

          <div className="grid">
            {recipes.map((item) => (
              <div key={item.id} className="recipe-card">
                <img src={item.image} alt="" />
                <h4>{item.title}</h4>
              </div>
            ))}
          </div>
        </section>

        {/* MEDICINE */}
        <section className="glass-card">
          <h2>💊 Medicine</h2>

          <div className="search">
            <input
              value={medicineQuery}
              onChange={(e) => setMedicineQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && searchMedicine()}
              placeholder="Enter medicine..."
            />
            <button onClick={searchMedicine}>Search</button>
          </div>

          {medicineLoading && <div className="loader"></div>}

          {medicine.map((item, index) => (
            <div key={index} className="medicine-box">
              <h4>{item.openfda?.brand_name?.[0]}</h4>
              <p>{item.indications_and_usage?.[0]?.substring(0, 200)}...</p>
            </div>
          ))}
        </section>

      </div>

      <footer className="footer">
        © 2026 Smart Health Intelligence
      </footer>
    </div>
  );
}

export default App;