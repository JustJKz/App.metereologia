function Home() {
  return (
    <div className="container">
      <div className="card">
        <h1>🌤️ ClimaVibe</h1>

        <div className="search">
          <input
            type="text"
            placeholder="Digite uma cidade..."
          />

          <button>Buscar</button>
        </div>

        <div className="weather">
          <h2>São Paulo</h2>

          <h1>25°C</h1>

          <p>☁️ Nublado</p>

          <div className="info">
            <span>💧 Umidade: 70%</span>
            <span>🌬️ Vento: 15 km/h</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;