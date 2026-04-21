import { User } from "@/src/libs/types";

interface ProfileViewProps {
  user: User;
}

export function ProfileView({ user }: ProfileViewProps) {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">Profile</h1>
      <div className="bg-card border border-muted rounded-lg p-6 max-w-md">
        <div className="mb-4">
          <p className="text-sm text-muted-foreground">Nombre</p>
          <p className="text-lg font-semibold">{user.name}</p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground">Rol</p>
          <p className="text-lg font-semibold">{user.role}</p>
        </div>
      </div>
    </div>
  );
}
