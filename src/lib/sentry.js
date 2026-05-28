import * as Sentry from '@sentry/react';

Sentry.init({
  dsn: 'https://5e95655843ac63b95a1ea3d1939457bf@o4511224669011968.ingest.us.sentry.io/4511457058226176',
  environment: import.meta.env.MODE,
  beforeSend(event) {
    if (event.extra) delete event.extra;
    if (event.user) delete event.user;
    if (event.breadcrumbs) {
      event.breadcrumbs.values = event.breadcrumbs.values?.filter(b => 
        !b.message?.includes('license') && !b.message?.includes('invoice')
      ) || [];
    }
    return event;
  },
  tracesSampleRate: 0,
  replaysSessionSampleRate: 0,
  replaysOnErrorSampleRate: 0,
});
