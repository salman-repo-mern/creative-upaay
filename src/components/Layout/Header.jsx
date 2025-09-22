import styles from './Header.module.css';
import { FiEdit2, FiLink, FiShare2, FiGrid, FiList } from 'react-icons/fi';

const Header = () => (
  <header className={styles.header}>
    <div className={styles.headerLeft}>
      <h1 className={styles.title}>Mobile App</h1>
      <button className={styles.iconButton}><FiEdit2 /></button>
      <button className={styles.iconButton}><FiLink /></button>
    </div>
    <div className={styles.headerRight}>
      <div className={styles.inviteSection}>
        <button type='button' className={styles.inviteButton}>Invite</button>
        <div className={styles.userStack}>
          <img src="https://i.pravatar.cc/150?img=1" alt="User 1" />
          <img src="https://i.pravatar.cc/150?img=2" alt="User 2" />
          <img src="https://i.pravatar.cc/150?img=3" alt="User 3" />
          <div className={styles.userMore}>+2</div>
        </div>
      </div>
      <button className={styles.shareButton}><FiShare2 /><span>Share</span></button>
      <div className={styles.viewToggle}>
        <button className={styles.active}><FiGrid /></button>
        <button><FiList /></button>
      </div>
    </div>
  </header>
);

export default Header;