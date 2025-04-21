export interface Contact {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  media?: {
    featured_image: {
      src: string;
      src_avatar?: string;
      cloudinary_id?: string;
    };
  };
  status: number;
  role: Role;
}

export type Role = 'admin' | 'broker' | 'coordinator';
