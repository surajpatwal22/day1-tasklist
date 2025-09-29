import React from 'react';

export default function TaskItem({ title, status }) {
  return (
    <li style={{ marginBottom: 8 }}>
      <strong>{title}</strong> — <em>{status}</em>
    </li>
  );
}
