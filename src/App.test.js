import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

test('encrypts and decrypts a message round-trip', () => {
  render(<App />);

  fireEvent.change(screen.getByLabelText('Plaintext'), { target: { value: 'meet at noon' } });
  fireEvent.change(screen.getByLabelText('Passphrase'), { target: { value: 'correct horse battery staple' } });
  fireEvent.click(screen.getByRole('button', { name: 'Encrypt' }));

  const ciphertext = screen.getByRole('status').textContent;
  expect(ciphertext.startsWith('U2FsdGVkX1')).toBe(true);

  fireEvent.click(screen.getByRole('button', { name: /use as input/i }));
  fireEvent.click(screen.getByRole('button', { name: 'Decrypt' }));

  expect(screen.getByRole('status')).toHaveTextContent('meet at noon');
});

test('rejects input that is not ciphertext', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('tab', { name: 'Decrypt' }));
  fireEvent.change(screen.getByLabelText('Ciphertext'), { target: { value: 'hello there!' } });
  fireEvent.change(screen.getByLabelText('Passphrase'), { target: { value: 'anything' } });
  fireEvent.click(screen.getByRole('button', { name: 'Decrypt' }));

  expect(screen.getByRole('alert')).toHaveTextContent(/isn’t valid ciphertext/i);
});
