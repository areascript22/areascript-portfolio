import {getRequestConfig} from 'next-intl/server';
import {hasLocale} from 'next-intl';
import {routing} from './routing';

export default getRequestConfig(async ({requestLocale}) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  const [commonMessages, projectsMessages, stackMessages, labMessages, contactMessages] =
    await Promise.all([
      import(`./messages/${locale}.json`).then((m) => m.default),
      import(`../features/projects/messages/${locale}.json`).then((m) => m.default),
      import(`../features/stack/messages/${locale}.json`).then((m) => m.default),
      import(`../features/lab/messages/${locale}.json`).then((m) => m.default),
      import(`../features/contact/messages/${locale}.json`).then((m) => m.default)
    ]);

  return {
    locale,
    messages: {
      ...commonMessages,
      Projects: projectsMessages,
      Stack: stackMessages,
      Lab: labMessages,
      Contact: contactMessages
    }
  };
});
