export interface AuthType {
  _id: string;
  name: string;
  surname: string;
  username: string;
  email: string;
  password: string;
  phone_number: string;
  profile_photo: string;
  zip: string;

  user_type: string;
  created_at: string;
  created_by: string;

  create_account_limit: number;
  create_plant_limit: number;
  create_post_limit: number;

  followers: string[];
  hashtags: string[];
  order_list: string[];
  wishlist: string[];

  permission: {
    create: boolean;
    update: boolean;
    delete: boolean;
    read: boolean;
  };
}

export interface RegisterType {
  name: string;
  surname: string;
  email: string;
  confirm_password: string;
  password: string;
}
