// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders ClangClippy title', () => {
    render(<App />);
    const titleElement = screen.getByText(/ClangClippy/i);
    expect(titleElement).toBeInTheDocument();
});
