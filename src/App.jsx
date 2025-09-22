import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { DndContext, closestCenter } from '@dnd-kit/core';
import { moveTask } from './features/boardSlice';
import Header from './components/Layout/Header';
import Sidebar from './components/layout/Sidebar';
import Column from './components/board/column';
import styles from './App.module.css';

function App() {
  const dispatch = useDispatch();
  const { columns, tasks, columnOrder } = useSelector((state) => state.board);

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over) return;
    const activeId = active.id;
    const overId = over.id;
    let sourceColumnId;
    for (const colId in columns) { if (columns[colId].taskIds.includes(activeId)) { sourceColumnId = colId; break; } }
    let destinationColumnId = overId;
    let destinationIndex;
    if(tasks[overId]) {
      for (const colId in columns) { if (columns[colId].taskIds.includes(overId)) { destinationColumnId = colId; break; } }
      destinationIndex = columns[destinationColumnId].taskIds.indexOf(overId);
    } else {
      destinationColumnId = overId;
      destinationIndex = columns[overId].taskIds.length;
    }
    const sourceIndex = columns[sourceColumnId].taskIds.indexOf(activeId);
    dispatch(moveTask({ source: { droppableId: sourceColumnId, index: sourceIndex }, destination: { droppableId: destinationColumnId, index: destinationIndex }, draggableId: activeId, }));
  };

  return (
    <div className={styles.appContainer}>
      <Sidebar />
      <div className={styles.mainContent}>
        <Header />
        <main className={styles.boardContainer}>
          <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <div className={styles.boardGrid}>
              {columnOrder.map((columnId) => {
                const column = columns[columnId];
                const columnTasks = column.taskIds.map((taskId) => tasks[taskId]);
                return <Column key={column.id} column={column} tasks={columnTasks} />;
              })}
            </div>
          </DndContext>
        </main>
      </div>
    </div>
  );

}

export default App;