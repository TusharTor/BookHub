export interface Book {
  id: number;
  title: string;
  author: string;
  yearPublished: number;
  price: number;
}

export interface CreateBookDto {
    id : number;
  title: string;
  author: string;
  yearPublished: number;
  price: number;
}