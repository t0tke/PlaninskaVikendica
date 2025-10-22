export class User {
  username: string = "";
  password: string = "";
  firstname: string = "";
  lastname: string = "";
  gender: "M" | "Z" | "" = "";   
  address: string = "";
  phone: string = "";
  email: string = "";
  profileImage: string=""
  creditCard: string = "";
  type: "turista" | "vlasnik" | "admin" | "guest" | ""= "";  
  active: boolean = false;
  deactivated:boolean=false;
  pendingApproval:boolean=true;
}


