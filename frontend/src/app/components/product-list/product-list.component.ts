import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
    selector: 'app-product-list',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './product-list.component.html',
    styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {
    products: Product[] = [];
    deleteConfirmationId: number | null = null;

    constructor(private productService: ProductService) { }

    ngOnInit(): void {
        this.loadProducts();
    }

    loadProducts(): void {
        this.productService.getProducts().subscribe(products => {
            this.products = products;
        });
    }

    deleteProduct(id: number | undefined): void {
        if (id) {
            this.deleteConfirmationId = id;
        }
    }

    confirmDelete(id: number): void {
        this.productService.deleteProduct(id).subscribe({
            next: () => {
                this.loadProducts();
                this.deleteConfirmationId = null;
            },
            error: (err) => console.error('Delete failed', err)
        });
    }

    cancelDelete(): void {
        this.deleteConfirmationId = null;
    }
}
