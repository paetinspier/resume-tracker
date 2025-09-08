export interface UserModel {
  id: number;
  uid: string;
  name: string;
  email: string;
  profileImageUrl: string;
  createdAt: string;
}

export interface UserPayloadModel {
  uid: string;
  name: string;
  email: string;
  profileImageUrl?: string;
}
