import { Component, OnInit } from '@angular/core';
import { AdministrationService } from '../administration.service';
import { Wallet } from '../model/wallet.model';
import { UserAccount } from '../model/user-account.model';
import { AuthService } from 'src/app/infrastructure/auth/auth.service';


@Component({
  selector: 'xp-user-account',
  templateUrl: './user-account.component.html',
  styleUrls: ['./user-account.component.css']
})
export class UserAccountComponent implements OnInit {

  user: UserAccount | null = null; // Podaci o korisniku
  wallet: Wallet | null = null; // Podaci o novčaniku
  userId = 0;
  userUsername = "";

  constructor(
    private administrationService: AdministrationService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.authService.user$.subscribe(user=>{this.userId = user.id; this.userUsername = user.username});
    this.loadUser(this.userUsername); // Pretpostavljeni username
    this.loadWallet(this.userId);
  }

  // Učitavanje podataka o korisniku i njegovom novčaniku
  loadUser(username: string): void {
    
    this.administrationService.getTouristProfile(username).subscribe({
      next: (response : any) => {
        this.user = response.value;
        console.log(this.user);
      },
      error: (err) => {
        console.error('Failed to fetch user profile:', err);
      }
    });
  }

  // Dobavljanje podataka o novčaniku
  loadWallet(touristId: number): void {
    console.log("Desio sam se")
    this.administrationService.getWalletByTouristId(touristId).subscribe({
      next: (wallet: Wallet) => {
        this.wallet = wallet;
      },
      error: () => {
        console.error('Failed to fetch wallet details.');
      }
    });
  }
}
