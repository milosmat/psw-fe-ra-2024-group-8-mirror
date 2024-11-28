import { Component } from '@angular/core';
import { BundleDTO } from '../model/pacage-publish';
import { MarketplaceService } from '../marketplace.service';
import { AuthService } from 'src/app/infrastructure/auth/auth.service';

@Component({
  selector: 'xp-pacage-published',
  templateUrl: './pacage-published.component.html',
  styleUrls: ['./pacage-published.component.css']
})

export class PacagePublishedComponent {
  bundles: BundleDTO[] = [];
  touristId: number | null = null; 

  constructor(
    private marketplaceService: MarketplaceService,
    private authService: AuthService 
  ) {}

  ngOnInit(): void {
    this.authService.user$.subscribe(user => {
      if (user) {
        this.touristId = user.id; 
        this.loadPublishedBundles();
      }
    });
  }

  loadPublishedBundles(): void {
    this.marketplaceService.getPublishedBundles().subscribe({
      next: (data) => {
        this.bundles = data;
      },
      error: (err) => {
        console.error('Error fetching published bundles', err);
      }
    });
  }

  addToCart(bundleId: number): void {
    if (this.touristId === null) {
      alert('Tourist ID not available. Please log in.');
      return;
    }
  
    const selectedBundle = this.bundles.find(bundle => bundle.id === bundleId);
    if (!selectedBundle) {
      alert('Selected bundle not found!');
      return;
    }
  
    const bundleToAdd = {
      id: selectedBundle.id,
      bundleName: selectedBundle.name,
      bundlePrice: selectedBundle.customPrice,
      bundleTours: selectedBundle.tours.map(tour => ({
        tourId: tour.tourId,
        tourName: tour.name,
        tourPrice: tour.price
      }))
    };
  
    this.marketplaceService.addBundleToCart(this.touristId, bundleToAdd).subscribe({
      next: () => {
        alert('Bundle successfully added to cart!');
      },
      error: (err) => {
        console.error('Error adding bundle to cart', err);
        alert('Failed to add bundle to cart.');
      }
    });
}
}
