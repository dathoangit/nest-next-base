import { type MigrationInterface, type QueryRunner } from 'typeorm';

const PERMISSIONS = [
  { name: 'user:read', description: 'Read users' },
  { name: 'user:write', description: 'Create or update users' },
  { name: 'role:read', description: 'Read roles' },
  { name: 'role:write', description: 'Create or update roles' },
  { name: 'permission:read', description: 'Read permissions' },
  { name: 'permission:write', description: 'Create or update permissions' },
  { name: 'auth:manage', description: 'Manage auth settings' },
] as const;

const ROLES = [
  { slug: 'admin', name: 'Administrator', description: 'Full access', isSystem: true },
  { slug: 'doctor', name: 'Doctor', description: 'Clinical staff', isSystem: true },
  { slug: 'nurse', name: 'Nurse', description: 'Nursing staff', isSystem: true },
] as const;

const ROLE_PERMISSIONS: Record<string, readonly string[]> = {
  admin: PERMISSIONS.map((permission) => permission.name),
  doctor: ['user:read'],
  nurse: ['user:read'],
};

export class SeedRbacDefaults1780650000000 implements MigrationInterface {
  name = 'SeedRbacDefaults1780650000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    for (const permission of PERMISSIONS) {
      await queryRunner.query(
        `INSERT INTO "permissions" ("name", "description")
         SELECT $1::varchar, $2::varchar
         WHERE NOT EXISTS (
           SELECT 1 FROM "permissions" WHERE "name" = $1::varchar
         )`,
        [permission.name, permission.description],
      );
    }

    for (const role of ROLES) {
      await queryRunner.query(
        `INSERT INTO "roles" ("slug", "name", "description", "is_system")
         SELECT $1::varchar, $2::varchar, $3::varchar, $4::boolean
         WHERE NOT EXISTS (
           SELECT 1 FROM "roles" WHERE "slug" = $1::varchar
         )`,
        [role.slug, role.name, role.description, role.isSystem],
      );
    }

    for (const [roleSlug, permissionNames] of Object.entries(ROLE_PERMISSIONS)) {
      for (const permissionName of permissionNames) {
        await queryRunner.query(
          `INSERT INTO "role_permissions" ("role_id", "permission_id")
           SELECT r.id, p.id
           FROM "roles" r
           CROSS JOIN "permissions" p
           WHERE r.slug = $1::varchar
             AND p.name = $2::varchar
             AND NOT EXISTS (
               SELECT 1
               FROM "role_permissions" rp
               WHERE rp.role_id = r.id
                 AND rp.permission_id = p.id
             )`,
          [roleSlug, permissionName],
        );
      }
    }

    await queryRunner.query(
      `INSERT INTO "user_roles" ("user_id", "role_id")
       SELECT u.id, r.id
       FROM "users" u
       CROSS JOIN "roles" r
       WHERE u.username = 'admin'
         AND r.slug = 'admin'
         AND NOT EXISTS (
           SELECT 1
           FROM "user_roles" ur
           WHERE ur.user_id = u.id
             AND ur.role_id = r.id
         )`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DELETE FROM "user_roles" ur
       USING "users" u, "roles" r
       WHERE ur.user_id = u.id
         AND ur.role_id = r.id
         AND u.username = 'admin'
         AND r.slug = 'admin'`,
    );

    await queryRunner.query(`DELETE FROM "role_permissions"`);
    await queryRunner.query(`DELETE FROM "roles"`);
    await queryRunner.query(`DELETE FROM "permissions"`);
  }
}
