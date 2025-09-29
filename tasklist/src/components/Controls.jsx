import React from 'react';
import LevelOne from './LevelOne';

export default function Controls({ count, onIncrement, onDecrement }) {
  return (
    <section>
      <h2>Prop-drilled Counter</h2>
      <LevelOne count={count} onIncrement={onIncrement} onDecrement={onDecrement} />
    </section>
  );
}
