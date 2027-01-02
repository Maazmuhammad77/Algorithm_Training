'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.query(
      'CREATE TYPE "UserRole" AS ENUM (\'OWNER\', \'ADMIN\', \'MANAGER\', \'TRAINEE\');',
    );

    await queryInterface.createTable('Users', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false,
      },
      name: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },
      email: {
        type: Sequelize.STRING(150),
        allowNull: false,
      },
      password: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },
      role: {
        type: '"UserRole"',
        allowNull: false,
      },
      isActive: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: true,
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false,
      },
    });

    // Unique email index (covers the UNIQUE requirement and the Users.email lookup index).
    await queryInterface.addIndex('Users', ['email'], {
      unique: true,
      name: 'unique_users_email',
    });

    // Only one Owner can exist in the organization (partial unique index).
    await queryInterface.sequelize.query(
      'CREATE UNIQUE INDEX "unique_organization_owner" ON "Users" ("role") WHERE "role" = \'OWNER\';',
    );
  },

  async down(queryInterface) {
    await queryInterface.dropTable('Users');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "UserRole";');
  },
};
