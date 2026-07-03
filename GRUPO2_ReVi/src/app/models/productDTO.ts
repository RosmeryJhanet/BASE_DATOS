export class ProductDTO {
    iddProduct: number = 0;
    nameProduct: string = '';
    descriptionProduct: string = '';
    conservationStatus: string = '';
    productStatus: string = 'DISPONIBLE';
    idUser: number = 0;
    idCategory: number = 0;
    images: string[] = [];
}
