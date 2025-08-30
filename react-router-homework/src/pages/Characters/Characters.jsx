import { Link } from "react-router-dom";
import characters from "../../data/characters.json";
import styles from "./Characters.module.css";
import { SortSelect } from "../../components/SortSelect/SortSelect";
import { useSortedData } from "../../hooks/useSortedData";

export function Characters() {
    const { sortedData, sortOrder, handleSortChange } = useSortedData(characters);

    return (
        <div className={styles.container}>
            <h1 className="title">Characters</h1>

            <SortSelect value={sortOrder} onChange={handleSortChange} />

            <div className={styles.list}>
                {sortedData.map((character) => (
                    <div key={character.id} className={styles.item}>
                        <Link className={styles.link} to={`/heroes/${character.id}`}>
                            {character.name}
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}
