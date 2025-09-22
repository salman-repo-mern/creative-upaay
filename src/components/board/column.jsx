import React from 'react';
import styles from './column.module.css';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import TaskCard from './TaskCard';

const Column = ({ column, tasks }) => {
  const { setNodeRef } = useDroppable({ id: column.id });

  const colorMap = {
    'todo': styles.todo,
    'on-progress': styles.onProgress,
    'done': styles.done,
  };

  return (
    <div className={styles.column}>
      <div className={`${styles.columnHeader} ${colorMap[column.id]}`}>
        <h3>{column.title}</h3>
        <span className={styles.taskCount}>{tasks.length}</span>
      </div>
      <SortableContext id={column.id} items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
        <div ref={setNodeRef} className={styles.taskList}>
          {tasks.map(task => <TaskCard key={task.id} task={task} />)}
        </div>
      </SortableContext>
    </div>
  );
};

export default Column;