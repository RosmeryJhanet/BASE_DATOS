import { ProductSummary } from './productSummary';

export class PublicationExplore {
  idPublication: number = 0;
  namePublication: string = '';
  typePublication: string = '';
  creationDate: string = '';
  idUser: number = 0;
  ownerName: string = '';
  product: ProductSummary = new ProductSummary();
}
