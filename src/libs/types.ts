export type User = {
  name: string;
  role: Role;
};

export type Role = "ADMIN" | "EMPLOYEE" | "USER";

export type AuthContextType = {
  user: User;
  setUser: (user: User) => void;
};

export type ViewId = "companies" | "employees" | "access" | "register";

export type View = {
  id: ViewId;
  label: string;
  icon?: string;
}

export type ViewContextType = {
  views: View[];
  setViews: (view: View[]) => void;
  activeView: ViewId | null;
  setActiveView: (viewId: ViewId) => void;
};
