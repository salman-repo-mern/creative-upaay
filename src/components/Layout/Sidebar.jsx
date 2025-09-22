import React from 'react';
import styles from './Sidebar.module.css';
import { FiHome, FiMessageSquare, FiUsers, FiSettings, FiPlus, FiBriefcase } from 'react-icons/fi';
import { BsDot } from 'react-icons/bs';

const Sidebar = () => (
  <aside className={styles.sidebar}>
    <div>
      <div className={styles.sidebarHeader}><h2 className={styles.logo}>Project M.</h2></div>
      <nav className={styles.nav}><ul className={styles.navList}>
        <li><a href="#" className={styles.navLink}><FiHome /> Home</a></li>
        <li><a href="#" className={styles.navLink}><FiMessageSquare /> Messages</a></li>
        <li><a href="#" className={styles.navLink}><FiUsers /> Tasks</a></li>
        <li><a href="#" className={styles.navLink}><FiBriefcase /> Members</a></li>
        <li><a href="#" className={styles.navLink}><FiSettings /> Settings</a></li>
      </ul></nav>
      <div className={styles.projectsSection}><div className={styles.projectsHeader}>
          <h3 className={styles.projectsTitle}>My Projects</h3><button><FiPlus /></button>
        </div><ul className={styles.navList}>
          <li><a href="#" className={`${styles.navLink} ${styles.activeProject}`}><BsDot className={styles.dotPurple}/> Mobile App</a></li>
          <li><a href="#" className={styles.navLink}><BsDot className={styles.dotOrange}/> Website Redesign</a></li>
          <li><a href="#" className={styles.navLink}><BsDot className={styles.dotGreen}/> Design System</a></li>
          <li><a href="#" className={styles.navLink}><BsDot className={styles.dotBlue}/> Wireframes</a></li>
        </ul></div>
    </div>
    <div className={styles.thoughtsBox}><div className={styles.lightbulb}>💡</div>
      <h4>Thoughts Time</h4><p>We don't have any notice for you, till then you can share your thoughts with your peers.</p>
      <button>Write a message</button>
    </div>
  </aside>
);

export default Sidebar; 