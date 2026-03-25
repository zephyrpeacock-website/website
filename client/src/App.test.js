import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Zephyr Peacock home content', () => {
  render(<App />);
  expect(screen.getByText(/Zephyr Peacock/i)).toBeInTheDocument();
});
