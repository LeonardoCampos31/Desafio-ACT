import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
    selector: 'app-product-form',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterModule],
    templateUrl: './product-form.component.html',
    styleUrls: ['./product-form.component.css']
})
export class ProductFormComponent implements OnInit {
    productForm: FormGroup;
    isEditMode = false;
    productId?: number;

    constructor(
        private fb: FormBuilder,
        private productService: ProductService,
        private route: ActivatedRoute,
        private router: Router
    ) {
        this.productForm = this.fb.group({
            name: ['', Validators.required],
            price: [0, [Validators.required, Validators.min(0)]],
            description: ['', Validators.required]
        });
    }

    ngOnInit(): void {
        this.productId = Number(this.route.snapshot.paramMap.get('id'));
        if (this.productId) {
            this.isEditMode = true;
            this.loadProduct(this.productId);
        }
    }

    loadProduct(id: number): void {
        this.productService.getProduct(id).subscribe(product => {
            this.productForm.patchValue(product);
        });
    }

    onSubmit(): void {
        if (this.productForm.valid) {
            const product: Product = this.productForm.value;
            if (this.isEditMode && this.productId) {
                product.id = this.productId;
                this.productService.updateProduct(this.productId, product).subscribe(() => {
                    this.router.navigate(['/products']);
                });
            } else {
                this.productService.createProduct(product).subscribe(() => {
                    this.router.navigate(['/products']);
                });
            }
        }
    }
}
