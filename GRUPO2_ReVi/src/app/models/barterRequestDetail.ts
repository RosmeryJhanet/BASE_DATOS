import { ProductSummary } from './productSummary';
import { BarterDetail } from './barterDetail';
import { Contact } from './contact';

export class BarterRequestDetail {
  idBarter: number = 0;
  barterStatus: string = '';
  message: string = '';
  requestDate: string = '';
  confirmedByOwner: boolean = false;
  confirmedByRequester: boolean = false;
  idPublication: number = 0;
  namePublication: string = '';
  publishedProduct: ProductSummary = new ProductSummary();
  idRequester: number = 0;
  requesterName: string = '';
  idOwner: number = 0;
  ownerName: string = '';
  offeredProducts: BarterDetail[] = [];
  ownerContact: Contact | null = null;
  requesterContact: Contact | null = null;
}
