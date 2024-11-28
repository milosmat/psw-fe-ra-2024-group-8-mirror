import { Component, OnInit } from '@angular/core';
import { MarketplaceService } from '../marketplace.service';
import { ShoppingCartDTO, ShoppingCartItemDTO } from '../model/shopping-cart';
import { AuthService } from 'src/app/infrastructure/auth/auth.service';
import { User } from 'src/app/infrastructure/auth/model/user.model';

@Component({
  selector: 'xp-shopping-cart',
  templateUrl: './shopping-cart.component.html',
  styleUrls: ['./shopping-cart.component.css']
})
export class ShoppingCartComponent implements OnInit {
  shoppingCart: ShoppingCartDTO | null = null;  
  touristId: number | null = null;  
  user: User | undefined;  
  errorMessage: string | null = null;  
  removeErrorMessage: string | null = null;  

  constructor(private service: MarketplaceService, private authService: AuthService) {}

  ngOnInit(): void {
    this.authService.user$.subscribe(user => {
      this.user = user;
      if (user) {
        this.touristId = user.id;  
        this.loadShoppingCart();  
      }
    });
  }

  // Metoda za učitavanje shopping kartice
  loadShoppingCart(): void {
    if (this.touristId === null) {
      this.errorMessage = 'User not logged in';
      return;
    }

    this.service.getShoppingCart(this.touristId).subscribe({
      next: (cart) => {
        this.shoppingCart = cart;
        this.errorMessage = null;  
      },
      error: (err) => {
        console.error('Error loading shopping cart', err);
        this.shoppingCart = null;  
        this.errorMessage = 'There was an error loading your shopping cart. Please try again later.';
      }
    });
  }

  removeTour(tourId: number): void {
    if (!this.touristId) {
      this.removeErrorMessage = 'User not logged in';
      return;
    }

    this.service.removeTourFromCart(this.touristId, tourId).subscribe({
      next: () => {
        this.removeErrorMessage = null;  
        this.loadShoppingCart();  
      },
      error: (err) => {
        console.error('Error removing tour from cart', err);
        this.removeErrorMessage = 'There was an error removing the tour from your cart. Please try again later.';
      }
    });
  }

  removeBundle(bundleId: number): void {
    if (!this.touristId) {
      this.removeErrorMessage = 'User not logged in';
      return;
    }

    this.service.removeBundleFromCart(this.touristId, bundleId).subscribe({
      next: () => {
        this.removeErrorMessage = null;
        this.loadShoppingCart();  
      },
      error: (err) => {
        console.error('Error removing bundle from cart', err);
        this.removeErrorMessage = 'There was an error removing the bundle from your cart. Please try again later.';
      }
    });
  }

  checkout(): void {
    if (this.touristId === null) {
      this.errorMessage = 'User not logged in';
      return;
    }

    const confirmed = window.confirm("Are you sure you want to proceed with the checkout?");
    if (!confirmed) {
      return; 
    }

    this.service.checkout(this.touristId).subscribe({
      next: () => {
        this.errorMessage = null;
        this.shoppingCart = null; 
        alert('Checkout completed successfully!');
      },
      error: (err) => {
        console.error('Error during checkout', err);
        this.errorMessage = 'There was an error processing your checkout. Please try again later.';
      }
    });
  }
}
