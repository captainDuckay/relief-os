import { ReliefNotification } from '@captainduckay/relief';

export const NOTIFICATION_LIMIT = 4;

export const WELCOME_NOTIFICATION: ReliefNotification = {
  id: 'welcome',
  title: 'Welcome to Relief',
  body: 'Press ? for the keyboard shortcuts, or right-click the desktop.',
  icon: 'sparkle',
  time: 'now',
};
