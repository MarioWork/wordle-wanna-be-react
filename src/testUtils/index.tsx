import { render, screen } from '@testing-library/react';
import userEventBase from '@testing-library/user-event';

// `delay: null` drops the waits between key presses.
export const userEvent = userEventBase.setup({ delay: null });

export { render, screen };
