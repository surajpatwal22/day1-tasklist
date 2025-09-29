import React from 'react';
import TaskItem from './TaskItem';

export default function TaskList({ tasks }) {
  return (
    <ul>
      {tasks.map(task => (
        <TaskItem key={task.id} title={task.title} status={task.status} />
      ))}
    </ul>
  );
}
