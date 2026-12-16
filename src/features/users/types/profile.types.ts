export interface UserProfile {
  id: string;
  username: string;
  email: string;
  phone: string;
  firstName: string;
  lastName: string;
  profilePhoto: string | null;
  emailVerified: boolean;
  phoneVerified: boolean;
  role: string;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateProfileResponse {
  status: boolean;
  code: number;
  payload: {
    user: UserProfile;
  };
}

export interface UpdateProfilePayload {
  firstName: string;
  lastName: string;
  phone: string;
  profilePhoto?: string | null;
}