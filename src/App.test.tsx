import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Mohit Wankhade portfolio sections', () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: /mohit wankhade/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /professional experience/i })).toBeInTheDocument();
  expect(screen.getAllByText(/eurofins/i).length).toBeGreaterThan(0);
  expect(screen.getAllByRole('link', { name: /linkedin/i }).length).toBeGreaterThan(0);
  expect(screen.queryByText(/mobile/i)).not.toBeInTheDocument();
});
