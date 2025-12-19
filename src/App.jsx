import { useMemo } from "react";
import { useThemeContext } from "./context/ThemeContext.jsx";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Main from "./components/Main.jsx";
import Skip from "./components/Skip.jsx";
import Loader from "./components/Loader.jsx";
import ThemeToggle from "./components/ThemeToggle.jsx";
import { globalStyles } from "./styles/globalStyles";
import { themeStyles } from "./styles/styles";
import "./App.css";

function App() {
    const { theme } = useThemeContext();
    const themeMeta = themeStyles[theme] || themeStyles.light;

    const containerStyle = useMemo(
        () => ({
            ...globalStyles.page,
            background: themeMeta.background,
            color: themeMeta.color,
        }),
        [themeMeta]
    );

    return (
        <div className="site-shell" style={containerStyle}>
            <Skip />
            <Header accent={themeMeta.accent} />
            <ThemeToggle />
            <Main accent={themeMeta.accent} />
            <Footer />
            <Loader />
        </div>
    );
}

export default App;
