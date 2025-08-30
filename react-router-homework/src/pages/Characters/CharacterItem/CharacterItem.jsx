import { useNavigate, useParams } from "react-router-dom";
import characters from "../../../data/characters.json";
import styles from "./CharacterItem.module.css";

export function Character() {
    const { id } = useParams();
    const navigate = useNavigate();
    const character = characters.find((c) => c.id.toString() === id);

    if (!character) {
        return <p>Персонаж не найден</p>;
    }

    return (
        <div>
            <div className={styles.card}>
                <h1 className={styles.title}>{character.name}</h1>
                <img src={character.image} alt={character.name} />
                <p className={styles.info}>
                    <strong>Status:</strong> {character.status}
                </p>
                <p className={styles.info}>
                    <strong>Species:</strong> {character.species}
                </p>
                <p className={styles.info}>
                    <strong>Gender:</strong> {character.gender}
                </p>
                <p className={styles.info}>
                    <strong>Created:</strong>{" "}
                    {new Date(character.created).toLocaleDateString()}
                </p>
                <button
                    className={styles.backButton}
                    onClick={() => navigate("/heroes")}
                >
                    ← Go Back
                </button>
            </div>
        </div>
    );
}
