import { render, screen } from '@testing-library/react';
import App from './App';

test('affiche le titre principal', () => {
  render(<App />);
  const heading = screen.getByText(/Composez/i);
  expect(heading).toBeInTheDocument();
});
