// exampleProperties.ts

 type Property = {
   id: number;
   title: string;
   price: number;
   ubication: string;
   image: string;
   date: string;
 };

export const UseProperties: Property[] = [
  {
    id: 1,
    title: 'Aldea Coba III',
    price: 100000,
    ubication: 'Playa del Carmen, Cancun Quintana Roo',
    image: '/images/propertie1.png',
    date: '2025-08-05 10:00',
  },
  {
    id: 2,
    title: 'Aldea Coba II',
    price: 50000,
    ubication: 'Playa del Carmen, Cancun Quintana Roo',
    image: '/images/propertie1.png',
    date: '2025-08-05 10:00',
  },
  {
    id: 3,
    title: 'Aldea Coba I',
    price: 150000,
    ubication: 'Playa del Carmen, Cancun Quintana Roo',
    image: '/images/propertie1.png',
    date: '2025-08-05 10:00',
  },
  {
    id: 4,
    title: 'Aldea Coba IV',
    price: 50000,
    ubication: 'Playa del Carmen, Cancun Quintana Roo',
    image: '/images/propertie1.png',
    date: '2025-08-05 10:00',
  },
  {
    id: 5,
    title: 'Aldea Coba V',
    price: 59000,
    ubication: 'Playa del Carmen, Cancun Quintana Roo',
    image: '/images/propertie1.png',
    date: '2025-08-05 10:00',
  },
  {
    id: 6,
    title: 'Aldea Coba VI',
    price: 80000,
    ubication: 'Playa del Carmen, Cancun Quintana Roo',
    image: '/images/propertie1.png',
    date: '2025-08-05 10:00',
  },
  {
    id: 7,
    title: 'Aldea Coba VII',
    price: 50000,
    ubication: 'Playa del Carmen, Cancun Quintana Roo',
    image: '/images/propertie1.png',
    date: '2025-08-05 10:00',
  },
  {
    id: 8,
    title: 'Aldea Coba VIII',
    price: 150000,
    ubication: 'Playa del Carmen, Cancun Quintana Roo',
    image: '/images/propertie1.png',
    date: '2025-08-05 10:00',
  },
  {
    id: 9,
    title: 'Aldea Coba IX',
    price: 50000,
    ubication: 'Playa del Carmen, Cancun Quintana Roo',
    image: '/images/propertie1.png',
    date: '2025-08-05 10:00',
  },
];
/*
export const examplePropertiesWithImages: Property[] = exampleProperties.map(property => ({
  ...property,
  image: `/images/properties/${property.id}.png`,
}));
*/
