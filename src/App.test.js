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
  expect(screen.getByRole('heading', { name: /Plan your gathering with us/i })).toBeInTheDocument();
  expect(screen.getByText(/Corporate meetings & team lunches/i)).toBeInTheDocument();
  expect(screen.getByText(/Birthdays & milestone celebrations/i)).toBeInTheDocument();
  expect(screen.getByText(/The team confirms availability and any agreed deposit/i)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Message us on Instagram/i })).toHaveAttribute(
    'href',
    'https://www.instagram.com/the_.secret._.garden',
  );
  expect(screen.getByRole('link', { name: /Message us on TikTok/i })).toHaveAttribute(
    'href',
    'https://www.tiktok.com/@the.secret._garden',
  );
  expect(screen.getByRole('heading', { name: /Five people. One shared vision/i })).toBeInTheDocument();
  expect(screen.getByText(/KSh 1.2M/)).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /A Taste of Nature. An Experience to Remember/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Socials/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Instagram: @the_.secret._.garden' })).toHaveAttribute(
    'href',
    'https://www.instagram.com/the_.secret._.garden',
  );
  expect(screen.getByRole('link', { name: 'TikTok: @the.secret._garden' })).toHaveAttribute(
    'href',
    'https://www.tiktok.com/@the.secret._garden',
  );
  expect(container.querySelector('.hero-presenter-photo')).not.toBeInTheDocument();
  expect(container.querySelectorAll('.priced-menu-category')).toHaveLength(10);
  expect(screen.getByText('Garden Herb Spring Rolls')).toBeInTheDocument();
  expect(container.querySelector('.priced-menu-category')).toHaveTextContent('KSh 650');
  expect(screen.queryByText(/menu prices are draft figures/i)).not.toBeInTheDocument();
  expect(screen.queryByText(/thank you|welcome your questions/i)).not.toBeInTheDocument();
});

test('makes service period pills reveal their matching booking photos', () => {
  const { container } = render(<App />);
  const servicePeriods = [
    ['Breakfast', '/bookings/breakfast.png'],
    ['Brunch', '/bookings/brunch.jpeg'],
    ['Lunch', '/bookings/lunch.jpeg'],
    ['Afternoon dining', '/bookings/afternoon%20dining.jpeg'],
    ['Dinner', '/bookings/dinner.jpeg'],
    ['Special events', '/bookings/special%20events.jpeg'],
  ];

  for (const [period, imagePath] of servicePeriods) {
    const periodPill = screen.getByRole('button', { name: period });
    fireEvent.click(periodPill);
    expect(periodPill).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('img', { name: `${period} at The Secret Garden` })).toHaveAttribute(
      'src',
      imagePath,
    );
    expect(container.querySelector('.service-period-card')).toHaveTextContent('5:00 a.m. – 10:00 p.m.');
    expect(container.querySelector('.service-period-menu-link')).toHaveAttribute('href', '#priced-menu');
  }

  const specialEventsPill = screen.getByRole('button', { name: 'Special events' });
  fireEvent.click(specialEventsPill);
  expect(specialEventsPill).toHaveAttribute('aria-expanded', 'false');
  expect(screen.queryByRole('img', { name: 'Special events at The Secret Garden' })).not.toBeInTheDocument();
});

test('provides working section links on every presenter profile', () => {
  const { container } = render(<App />);
  const presenterSections = container.querySelectorAll('.presenter-section');
  const orgChartLinks = container.querySelectorAll('.org-card-link');

  expect(presenterSections).toHaveLength(5);
  expect(orgChartLinks).toHaveLength(5);
  orgChartLinks.forEach((link) => {
    expect(container.querySelector(link.getAttribute('href'))).toBeInTheDocument();
  });
  presenterSections.forEach((section) => {
    const navigation = section.querySelector('.presenter-chapters');
    expect(navigation).toBeInTheDocument();
    expect(navigation.querySelectorAll('a').length).toBeGreaterThan(0);
    navigation.querySelectorAll('a').forEach((link) => {
      expect(container.querySelector(link.getAttribute('href'))).toBeInTheDocument();
    });
  });
});

test('opens a management profile to show responsibilities', () => {
  render(<App />);
  const profileButton = screen.getByRole('button', { name: /Vanessa Wanjiku/i });
  fireEvent.click(profileButton);
  expect(profileButton).toHaveAttribute('aria-expanded', 'true');
  expect(screen.getByText(/Staff management and supervision/i)).toBeInTheDocument();
});

test('shows corporate and private event booking duties for Balqeesa', () => {
  render(<App />);
  const profileButton = screen.getByRole('button', { name: /Balqeesa Rashid/i });
  fireEvent.click(profileButton);
  expect(screen.getByText(/Coordinate advance bookings for corporate events and private functions/i)).toBeInTheDocument();
});

test('renders Ida’s detailed text-only marketing presentation', () => {
  const { container } = render(<App />);
  const marketing = container.querySelector('#marketing-presentation .marketing-section');
  expect(marketing).toBeInTheDocument();
  expect(marketing.querySelectorAll('img')).toHaveLength(0);
  expect(screen.getByText(/03 · Marketing objectives/i)).toBeInTheDocument();
  expect(screen.getByText(/04 · Our target market/i)).toBeInTheDocument();
  expect(screen.getByText(/05 · Our marketing mix — the 4Ps/i)).toBeInTheDocument();
  expect(screen.getByText(/06 · Digital marketing & promotions/i)).toBeInTheDocument();
  expect(screen.getByText(/07 · The guest experience journey/i)).toBeInTheDocument();
  expect(screen.getByText(/Google & listings/i)).toBeInTheDocument();
  expect(screen.getByText(/Corporate clients/i)).toBeInTheDocument();
  expect(screen.queryByText(/MEASURE & IMPROVE/i)).not.toBeInTheDocument();
  expect(screen.queryByText(/Review reach, engagement, menu visits, booking and event enquiries/i)).not.toBeInTheDocument();
});
