import type { StateBrokerCreate, StateBrokerUpdate } from '../types/broker';
import type { Role } from '~/types/global';

export const brokerStateCreateToData = (state: StateBrokerCreate) => {
  const auth = useAuth();
  const roles = [state.role] as Role[];
  const form = {
    name: state.name,
    username: state.username,
    phone: state.phone,
    primaryEmail: state.primaryEmail.toLocaleLowerCase(),
    password: state.password,
    workspaces: [
      {
        name: auth.currentWorkspace?.name ?? '',
        email: state.email,
        idWorkspace: auth.currentWorkspace?.idWorkspace ?? '',
        roles: roles,
      },
    ],
    verified: true,
  };
  return form;
};

// Initial states

export const InitialStateBrokerCreate: StateBrokerCreate = {
  name: '',
  role: undefined,
  email: '',
  primaryEmail: '',
  username: '',
  phone: '',
  password: '',
  confirmPassword: '',
  avatar: '',
  avatarFile: null,
};

export const InitialStateBrokerUpdate: StateBrokerUpdate = {
  name: '',
  role: undefined,
  email: '',
  primaryEmail: '',
  username: '',
  phone: '',
  avatar: '',
  avatarFile: null,
};
