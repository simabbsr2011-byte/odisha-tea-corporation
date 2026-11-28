export interface Product {
  id: string;
  name: string;
  subtitle: string;
  badge: string;
  description: string;
  weight: string;
  image: string;
  tastingNotes: string[];
  brewing: {
    temp: string;
    time: string;
    amount: string;
  };
  features: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  aspect: string;
}
