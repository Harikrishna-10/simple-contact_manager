import { UserType } from "./users";

export interface ContactType {
  id?: string;
  name?: string;
  email?: string;
  userId?: string | undefined;
}
