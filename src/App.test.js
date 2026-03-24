import { render, screen } from '@testing-library/react';
import App from './App';

test('renders portfolio name', () => {
  render(<App />);
  const nameElement = screen.getAllByText(/Rajasekar/i)[0];
  expect(nameElement).toBeInTheDocument();
});
