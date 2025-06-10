import type { Broker } from '../types/broker';
import type { Contact } from '../types/contacts-capital';

export const contactsCapitalTobrokers = (): Broker[] => {
  const newBrokers: Broker[] = contactsCapital.map((contact: Contact): Broker => {
    return {
      _id: contact._id,
      avatar: contact.media?.featured_image.src ?? '',
      name: contact.name,
      phone: contact.phone,
      primaryEmail: contact.email,
      username: contact.name,
      verified: true,
      workspaces: [],
      disabled: false,
    };
  });
  return newBrokers;
};
