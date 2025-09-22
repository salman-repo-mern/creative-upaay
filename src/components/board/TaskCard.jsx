import React from 'react';
import styles from './TaskCard.module.css';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { FiMoreHorizontal, FiMessageSquare, FiPaperclip } from 'react-icons/fi';

const TaskCard = ({ task }) => {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: task.id });
  const style = { transform: CSS.Transform.toString(transform), transition };

  const priorityClasses = {
    'Low': styles.low,
    'High': styles.high,
    'Completed': styles.completed,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners} className={styles.card}>
      <div className={styles.cardHeader}>
        <span className={`${styles.priority} ${priorityClasses[task.priority]}`}>{task.priority}</span>
        <button><FiMoreHorizontal /></button>
      </div>
      <h4 className={styles.cardTitle}>{task.title}</h4>
      <p className={styles.cardDescription}>{task.description}</p>
      <div className={styles.cardFooter}>
        <div className={styles.cardStats}>
          <span><FiMessageSquare /> {task.comments} Comments</span>
          <span><FiPaperclip /> {task.files} files</span>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;