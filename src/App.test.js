import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('renders the restaurant proposal with all five presenter sections', () => {
  const { container } = render(<App />);
  expect(screen.getByRole('heading', { name: /A different kind of dining experience/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Farm-to-Table Through Culinary Showmanship/i })).toBeInTheDocument();
  expect(container.querySelectorAll('.presenter-section')).toHaveLength(5);
  expect(screen.getByRole('heading', { name: /Five people. One shared vision/i })).toBeInTheDocument();
  expect(screen.getByText(/KSh 1.2M/)).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Thank You/i })).toBeInTheDocument();
  expect(container.querySelectorAll('.presenter-photo img')).toHaveLength(5);
});

test('opens a management profile to show responsibilities', () => {
  render(<App />);
  const profileButton = screen.getByRole('button', { name: /Vanessa Wanjiku/i });
  fireEvent.click(profileButton);
  expect(profileButton).toHaveAttribute('aria-expanded', 'true');
  expect(screen.getByText(/Staff management and supervision/i)).toBeInTheDocument();
});
