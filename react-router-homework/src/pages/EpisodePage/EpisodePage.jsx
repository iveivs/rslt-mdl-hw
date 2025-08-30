import episodes from '../../data/episode.json'
import { Link } from 'react-router-dom';
import styles from './EpisodePage.module.css'
import { useSortedData } from '../../hooks/useSortedData';
import { SortSelect } from '../../components/SortSelect/SortSelect';

export function EpisodePage() {
    const { sortedData, sortOrder, handleSortChange } = useSortedData(episodes);
    return (
        <div className={styles.container}>
            <h1 className='title'>Episodes</h1>

            <SortSelect value={sortOrder} onChange={handleSortChange} />

            <div className={styles.list}>
                {sortedData.map((episode) => (
                    <div key={episode.id} className={styles.item}>
                        <Link to={`/episodes/${episode.id}`} className={styles.link}>
                            {episode.name}
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}
