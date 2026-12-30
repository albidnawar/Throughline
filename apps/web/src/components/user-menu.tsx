import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getCurrentUser } from "@/lib/supabase/server";

export async function UserMenu() {
  const user = await getCurrentUser();
  if (!user) return null;
  return (
    <div className="flex items-center gap-2 md:flex-col md:items-start">
      <p className="truncate text-muted-foreground" title={user.email ?? undefined}>
        {user.email ?? "Signed in"}
      </p>
      <form action="/auth/signout" method="post">
        <Button type="submit" variant="outline" size="sm">
          <LogOut data-icon="inline-start" aria-hidden="true" />
          Sign out
        </Button>
      </form>
    </div>
  );
}
