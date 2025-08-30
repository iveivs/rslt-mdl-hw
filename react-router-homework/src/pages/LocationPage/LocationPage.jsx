import { SortSelect } from "../../components/SortSelect/SortSelect";
import locationsData from "../../data/location.json";
import { useSortedData } from "../../hooks/useSortedData";
import styles from "./LocationPage.module.css";
import { Link } from "react-router-dom";

export function LocationPage() {
    const { sortedData, sortOrder, handleSortChange } =
        useSortedData(locationsData);
    return (
        <div className={styles.container}>
            <h1 className="title">Locations</h1>
            <SortSelect value={sortOrder} onChange={handleSortChange} />
            <div className={styles.list}>
                {sortedData.map((location) => (
                    <div key={location.id} className={styles.item}>
                        <Link
                            to={`/locations/${location.id}`}
                            className={styles.link}
                        >
                            {location.name}
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}
