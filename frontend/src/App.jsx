import DeviceList from "./pages/DeviceList";
import "./App.css";

/**
 * Root application component for the Network Management System.
 */
function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Network Management System</h1>
      </header>
      <main>
        <DeviceList />
      </main>
    </div>
  );
}

export default App;
