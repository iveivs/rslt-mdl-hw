import styles from "./SortSelect.module.css";

export function SortSelect({ value, onChange }) {
    return (
        <div className={styles.sort}>
            <label>Sort by created: </label>
            <select value={value} onChange={onChange}>
                <option value="asc">ASC</option>
                <option value="desc">DESC</option>
            </select>
        </div>
    );
}
