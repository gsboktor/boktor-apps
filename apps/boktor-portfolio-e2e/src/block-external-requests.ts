import { Page } from '@playwright/test';

/** Analytics and other external systems must not affect the tests, and the tests must not send data to them. */
export const blockExternalRequests = (page: Page) =>
  page.route(
    (url) => url.hostname !== 'localhost',
    (route) => route.abort(),
  );
