import { Routes, Route } from "react-router-dom";
import "./App.css";
import { NavBar } from "./components/NavBar/NavBar";
import { HomePage } from "./pages/HomePage/HomePage";
import { Characters } from "./pages/Characters/Characters";
import { LocationPage } from "./pages/LocationPage/LocationPage";
import { EpisodePage } from "./pages/EpisodePage/EpisodePage";
import { Character } from "./pages/Characters/CharacterItem/CharacterItem";
import { EpisodeItem } from "./pages/EpisodePage/EpisodeItem/EpisodeItem";
import { LocationItem } from "./pages/LocationPage/LocationItem/LocationItem";
import { NotFoundPage } from "./pages/NotFoundPage/NotFoundPage";
function App() {
    return (
        <>
            <NavBar />
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/heroes" element={<Characters />}></Route>
                <Route path="/heroes/:id" element={<Character />} />
                <Route path="/locations" element={<LocationPage />} />
                <Route path="/locations/:id" element={<LocationItem />} />
                <Route path="/episodes" element={<EpisodePage />} />
                <Route path="/episodes/:id" element={<EpisodeItem />} />
                <Route path="/*" element={<NotFoundPage />} />
            </Routes>
        </>
    );
}

export default App;
