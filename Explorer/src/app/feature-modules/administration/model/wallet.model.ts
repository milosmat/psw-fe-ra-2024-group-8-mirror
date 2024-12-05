export interface Wallet {
    id: number;
    touristId: number;
    adventureCoins: number;
    transactions: Transaction[];
  }
  
  export interface Transaction {
    amount: number;
    description: string;
    transactionTime: string;
    administratorId: number;
    walletID: number;
  }
  