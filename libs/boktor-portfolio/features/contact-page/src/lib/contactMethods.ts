type ContactMethod = {
  id: string;
  card: { header: string; subHeader: string; iconLabel: string };
  details: { header: string; subHeader: string; toast: string; clipboard: string };
};

export const CONTACT_METHODS: ContactMethod[] = [
  {
    id: 'hover1',
    card: { header: 'email address', subHeader: 'fastest way to contact', iconLabel: 'EM' },
    details: {
      header: 'gsboktor@gmail.com',
      subHeader: 'send me an email',
      toast: "Copied:  ' gsboktor@gmail.com '",
      clipboard: 'gsboktor@gmail.com',
    },
  },
  {
    id: 'hover2',
    card: { header: 'phone number', subHeader: 'response within 2 hours', iconLabel: 'PN' },
    details: {
      header: '615 • 243 • 3596',
      subHeader: 'send me a voicemail',
      toast: "Copied:  ' (615) 243 3596 '",
      clipboard: '6152433596',
    },
  },
  {
    id: 'hover3',
    card: { header: 'linkedIn page', subHeader: 'response within 1 day', iconLabel: 'LI' },
    details: {
      header: 'linkedin.com/george-boktor',
      subHeader: 'send me a connection invite',
      toast: "Copied:  ' https://linkedin.com/in/george-boktor '",
      clipboard: 'https://linkedin.com/in/george-boktor/',
    },
  },
  {
    id: 'hover4',
    card: { header: 'buy me a coffee', subHeader: 'response within 1 week', iconLabel: 'BC' },
    details: {
      header: 'buymeacoffee.com/gsboktor',
      subHeader: 'send me a donation',
      toast: "Copied:  ' https://buymeacoffee.com/gsboktor '",
      clipboard: 'https://buymeacoffee.com/gsboktor',
    },
  },
];
