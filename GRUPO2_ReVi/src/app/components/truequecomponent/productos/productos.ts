import { Component, ViewChild } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule, MatTabGroup } from '@angular/material/tabs';
import { ProductList } from '../../productcomponent/product-list/product-list';
import { ProductInsert } from '../../productcomponent/product-insert/product-insert';

@Component({
  selector: 'app-productos-trueque',
  imports: [MatIconModule, MatTabsModule, ProductList, ProductInsert],
  templateUrl: './productos.html',
  styleUrl: './productos.css',
})
export class ProductosTrueque {
  @ViewChild(MatTabGroup) tabGroup?: MatTabGroup;
  @ViewChild(ProductList) productList?: ProductList;

  onProductoRegistrado() {
    if (this.tabGroup) {
      this.tabGroup.selectedIndex = 0;
    }
    this.productList?.ngOnInit();
  }
}
