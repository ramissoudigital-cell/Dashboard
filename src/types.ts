export type User = {
  id: string;
  name: string;
  location: string;
  avatarUrl: string;
  points: number;
  available: number;
};

export type Doer = {
  id: string;
  name: string;
  location: string;
  avatarUrl: string;
  level: number;
  rating: number;
  experience: string;
  awards: number;
  points: number;
  biodata: string;
};

export type Task = {
  id: string;
  doerId: string;
  title: string;
  date: string;
  milestone: string;
  progress: number;
  status: 'Updated' | 'Pending';
};

export type RegisteredUser = {
  email: string;
  firstName: string;
  lastName: string;
  username: string;
  workStructure: 'solo' | 'company';
  bio: string;
  skills: string[];
  profilePhoto: string | null;
  idDocumentName: string | null;
  role: 'client' | 'freelancer' | 'directeur';
  accreditationCode?: string;
};

declare global {
  interface Window {
    electronAPI?: {
      setTitleBarColor: (color: string, symbolColor?: string) => void;
    };
  }
}

export type ScreenState = 'welcome' | 'auth' | 'dashboard' | 'invite' | 'create' | 'publications' | 'create_task' | 'offer_details' | 'categories_list' | 'freelancer_profile' | 'chat' | 'news' | 'info' | 'payment' | 'settings' | 'qr_code' | 'map' | 'balance' | 'expenses' | 'blank' | 'profile_detail' | 'password' | 'notifications' | 'assistance' | 'report_problem' | 'about' | 'language' | 'privacy_policy' | 'calendar' | 'freelancer_calendar' | 'studio_taskup';
