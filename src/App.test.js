import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('renders the restaurant proposal with all five presenter sections', () => {
  const { container } = render(<App />);
  expect(screen.getByRole('heading', { name: /A different kind of dining experience/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Farm-to-Table Through Culinary Showmanship/i })).toBeInTheDocument();
  expect(container.querySelectorAll('.presenter-section')).toHaveLength(5);
  expect(container.querySelectorAll('.presenter-photo img')).toHaveLength(5);
  expect(container.querySelectorAll('.presentation-handover')).toHaveLength(0);
  expect(container.querySelectorAll('.presenter-time')).toHaveLength(0);
  expect(screen.queryByRole('link', { name: /Begin Presentation/i })).not.toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /200 places to gather/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Five people. One shared vision/i })).toBeInTheDocument();
  expect(screen.getByText(/KSh 1.2M/)).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /A Taste of Nature. An Experience to Remember/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Socials/i })).toBeInTheDocument();
});

test('opens a management profile to show responsibilities', () => {
  render(<App />);
  const profileButton = screen.getByRole('button', { name: /Vanessa Wanjiku/i });
  fireEvent.click(profileButton);
  expect(profileButton).toHaveAttribute('aria-expanded', 'true');
  expect(screen.getByText(/Staff management and supervision/i)).toBeInTheDocument();
});
