import { Role } from "@prisma/client";

const permissions: Record<Role, string[]> = {
  ADMIN: ["masterdata:write", "matrix:write", "assessment:write", "assessment:approve"],
  MANAGER: ["assessment:write", "assessment:approve"],
  ASSESSOR: ["assessment:write"],
  VIEWER: ["assessment:read"]
};

export function can(role: Role, permission: string) {
  return permissions[role]?.includes(permission) ?? false;
}
