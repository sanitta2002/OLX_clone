export interface Product {
  id: string;                
  title: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
  postedAt: Date;            
  userId: string;             
  userEmail?: string;  
  userName?: string; 
     
}
