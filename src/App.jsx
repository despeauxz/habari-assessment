import { AnimatePresence } from "framer-motion";
import { useAuth } from "./context/AuthContext";
import LoginForm from "./pages/Login";
import { DataTable } from "./pages/Emails";


const App = () => {
    const { user } = useAuth();

    const handleLogout = () => {
        
    }

    return (
        <AnimatePresence mode="wait">
            {!user ? (
                <LoginForm key="login" />
            ) : (
                <DataTable key="data-table" user={user} onLogout={handleLogout} />
            )}
        </AnimatePresence>
    );
}

export default App;
