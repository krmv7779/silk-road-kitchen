// Types follow the class diagram in docs/uml/class-diagram.png

export type MenuItem = {
  id: string;
  name: string;
  category: string;
  price: number; // UZS
  prepTime: number; // minutes
  emoji: string; // stands in for a photo
  description: string;
};
