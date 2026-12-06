import React from 'react';

const drinks = [
  { name: 'Coffee', price: 70 },
  { name: 'Water', price: 40 },
  { name: 'Soda', price: 80 },
];

export default function Shop() {
  return (
    <main className="gate-stall" aria-labelledby="gate-stall-title">
      <style>{styles}</style>
      <div className="gate-stall__menu">
        <h1 id="gate-stall-title">Gate Stall</h1>
        <ul className="gate-stall__drinks">
          {drinks.map(({ name, price }) => (
            <li key={name}>
              <span>{name}</span>{' '}
              <span className="gate-stall__price">{price}</span>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}

const styles = `
  .gate-stall {
    box-sizing: border-box;
    display: grid;
    min-height: 100vh;
    min-height: 100svh;
    place-items: center;
    padding: clamp(20px, 5vw, 64px);
    color: #21382e;
    background: radial-gradient(ellipse at 20% 15%, #36564a, #172e27 74%);
    font: 400 1rem/1.5 "Inter", "Segoe UI", sans-serif;
  }

  .gate-stall__menu {
    box-sizing: border-box;
    width: min(100%, 36rem);
    padding: clamp(28px, 6vw, 64px);
    border: 1px solid #e4d9be;
    border-radius: 18px;
    background: #faf6ea;
    box-shadow: 0 28px 64px rgb(8 24 18 / 32%);
  }

  .gate-stall__menu h1 {
    margin: 0 0 32px;
    color: inherit;
    font: 400 clamp(2.5rem, 8vw, 4.5rem)/1.05 "Cormorant Garamond", Georgia, serif;
    letter-spacing: -0.045em;
  }

  .gate-stall__menu h1::before {
    display: block;
    width: 32px;
    height: 3px;
    margin-bottom: 18px;
    border-radius: 3px;
    background: #98763e;
    content: "";
  }

  .gate-stall__drinks {
    margin: 0;
    padding: 0;
    border-bottom: 1px solid #e1d8c3;
    list-style: none;
  }

  .gate-stall__drinks li {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 1rem;
    padding: 15px 0;
    border-top: 1px solid #e1d8c3;
    font-size: clamp(1rem, 4vw, 1.25rem);
  }

  .gate-stall__price {
    font-weight: 700;
    font-variant-numeric: tabular-nums;
  }
`;
