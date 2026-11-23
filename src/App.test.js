import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the restaurant proposal', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /More than a place to eat/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Meet the management team/i })).toBeInTheDocument();
  expect(screen.getByText(/KSh 1.2M/)).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Thank You/i })).toBeInTheDocument();
});
