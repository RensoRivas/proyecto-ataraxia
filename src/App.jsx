import { InventoryProvider } from "./context/InventoryContext";
import AppRouter from "./routes/AppRouter";

function App() {
  return (
    <InventoryProvider>
      <AppRouter />
    </InventoryProvider>
  );
}

export default App;