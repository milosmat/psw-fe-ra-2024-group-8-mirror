import { Component } from '@angular/core';
import { BundleDTO } from '../model/pacage-publish';
import { User } from 'src/app/infrastructure/auth/model/user.model';
import { MarketplaceService } from '../marketplace.service';
import { AuthService } from 'src/app/infrastructure/auth/auth.service';

@Component({
  selector: 'xp-my-tour-pacages',
  templateUrl: './my-tour-pacages.component.html',
  styleUrls: ['./my-tour-pacages.component.css']
})
export class MyTourPacagesComponent {
  purchasedBundles: BundleDTO[] = [];  // Kupljeni paketi
  user: User | undefined;  // Ulogovani korisnik
  errorMessage: string | null = null;  // Greška pri učitavanju

  constructor(private marketplaceService: MarketplaceService, private authService: AuthService) {}

  ngOnInit(): void {
    // Učitavanje podataka o ulogovanom korisniku
    this.authService.user$.subscribe(user => {
      this.user = user;
      if (user) {
        this.loadPurchasedBundles(user.id);  // Učitavamo kupljene pakete kada je korisnik ulogovan
      }
    });
  }

  // Metoda za učitavanje kupljenih paketa
  loadPurchasedBundles(touristId: number): void {
    this.marketplaceService.getPurchasedBundles(touristId).subscribe({
      next: (bundles) => {
        this.purchasedBundles = bundles;
        this.errorMessage = null;  // Resetujemo grešku ako je učitavanje uspešno
      },
      error: (err) => {
        console.error('Error loading purchased bundles', err);
        this.errorMessage = 'There was an error loading your purchased bundles. Please try again later.';
      }
    });
  }
}
