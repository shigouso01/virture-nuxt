import type { Broker, ExternalBroker, Lead } from '../types/lead';
import type { LeadCapital } from '../types/leads-capital';

export const leadsCapitalToLeads = (): Lead[] => {
  const newLeads: Lead[] = leadsCapital.map((lead: LeadCapital): Lead => {
    return {
      _id: lead._id,
      email: lead.contact_lead.email,
      idWorkspace: '',
      interestedIn: lead.zones,
      medium: {
        _id: lead.contact.medium._id,
        icon: lead.contact.medium.media.src,
        name: lead.contact.medium.name,
        type: 'medium',
      },
      name: lead.contact_lead_name,
      phase: lead.phase,
      phone: lead.contact_lead.phone,
      registration: lead.registration,
      source: {
        _id: lead.contact.source._id,
        icon: lead.contact.source.media.src,
        name: lead.contact.source.name,
        type: 'source',
      },
      currency: lead.currency,
      assigned: getBrokerAssigned(lead),
      assignedUser: 'Carlos Ruiz',
      created_at: dateDayjs(lead.created_at).toDate(),
      updated_at: dateDayjs(lead.updated_at).toDate(),
      postponed: {
        date_at: dateDayjs(lead.postponed.date_at).toDate(),
      },
      reviewed: {
        date_at: lead.reviewed.date_at ? dateDayjs(lead.reviewed.date_at).toDate() : undefined,
        is_reviewed: lead.reviewed.is_reviewed,
      },
      external_broker: existBrokerExternal(lead),
      language: lead.contact.language,
    };
  });
  return newLeads;
};

const getBrokerAssigned = (lead: LeadCapital): Broker | undefined => {
  const broker = lead.internal_admin ?? lead.internal_broker;
  if (!broker) return undefined;
  return {
    ...broker,
    media: {
      src: broker?.media?.featured_image.src ?? '',
    },
  };
};

const existBrokerExternal = (lead: LeadCapital): ExternalBroker | undefined => {
  const external_broker = lead.external_broker;
  if (Object.keys(external_broker).length === 0) return undefined;
  else {
    return {
      _id: lead.external_broker._id!,
      name: lead.external_broker?.name ?? '',
      email: lead.external_broker?.email ?? '',
      active: lead.external_broker?.active ?? false,
      media: { src: undefined },
    };
  }
};
