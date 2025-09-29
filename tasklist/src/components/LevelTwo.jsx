import React from 'react';

export default function LevelTwo({ count, onIncrement, onDecrement }) {
  return (
    <div style={{ marginTop: 8 }}>
      <div>Count: <strong>{count}</strong></div>
      <button onClick={onIncrement} style={{ marginRight: 6 }}>+</button>
      <button onClick={onDecrement}>-</button>
    </div>
  );
}
