import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import LoadingScreen from '../LoadingScreen';

describe('LoadingScreen', () => {
  it('should render BICTDA ACADEMY title', () => {
    render(<LoadingScreen />);
    
    expect(screen.getByText('BICTDA ACADEMY')).toBeInTheDocument();
  });

  it('should render progress bar', () => {
    render(<LoadingScreen />);
    
    expect(screen.getByText(/Loading\.\.\./)).toBeInTheDocument();
  });

  it('should show progress percentage', async () => {
    render(<LoadingScreen />);
    
    await waitFor(() => {
      expect(screen.getByText(/\d+%/)).toBeInTheDocument();
    });
  });
});
