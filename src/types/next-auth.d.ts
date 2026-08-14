import "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      username: string;
      fullName: string;
      role: string;
      email?: string | null;
    };
  }

  interface User {
    id: string;
    username: string;
    fullName: string;
    role: string;
  }
}
