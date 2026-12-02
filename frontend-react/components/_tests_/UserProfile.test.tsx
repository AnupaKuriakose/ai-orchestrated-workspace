// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import UserProfile from '../UserProfile.js';

afterEach(cleanup);

describe('UserProfile', () => {
  it('renders the user name and accessible edit control', () => {
    render(
      <UserProfile
        userId="user-42"
        initialName="Ada Lovelace"
        onProfileUpdate={() => undefined}
      />,
    );

    expect(screen.getByRole('heading', { name: 'Welcome, Ada Lovelace' })).toBeTruthy();
    expect(screen.getByTestId('user-profile-user-42')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Toggle edit form' }).getAttribute('aria-expanded'))
      .toBe('false');
  });

  it('opens the labeled edit field when the edit button is activated by keyboard', async () => {
    const user = userEvent.setup();
    render(
      <UserProfile
        userId="user-42"
        initialName="Ada Lovelace"
        onProfileUpdate={() => undefined}
      />,
    );

    screen.getByRole('button', { name: 'Toggle edit form' }).focus();
    await user.keyboard('{Enter}');

    expect(screen.getByRole('textbox', { name: 'Edit your username' })).toBeTruthy();
  });

  it('saves the edited name and returns to the view state', async () => {
    const user = userEvent.setup();
    const onProfileUpdate = vi.fn((newName: string) => undefined);
    render(
      <UserProfile
        userId="user-42"
        initialName="Ada Lovelace"
        onProfileUpdate={onProfileUpdate}
      />,
    );

    await user.click(screen.getByRole('button', { name: 'Toggle edit form' }));
    const nameInput = screen.getByRole('textbox', { name: 'Edit your username' });
    await user.clear(nameInput);
    await user.type(nameInput, 'Grace Hopper');
    await user.click(screen.getByRole('button', { name: 'Save Profile' }));

    expect(onProfileUpdate).toHaveBeenCalledWith('Grace Hopper');
    expect(screen.getByRole('heading', { name: 'Welcome, Grace Hopper' })).toBeTruthy();
    expect(screen.queryByRole('textbox')).toBeNull();
  });
});
