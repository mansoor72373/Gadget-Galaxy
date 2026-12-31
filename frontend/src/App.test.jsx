import { render, screen } from '@testing-library/react';
import App from './app/App';

test('renders Gadget Galaxy storefront', () => {
  render(<App />);
  const linkElement = screen.getByText(/Gadget Galaxy/i);
  expect(linkElement).toBeInTheDocument();
});
