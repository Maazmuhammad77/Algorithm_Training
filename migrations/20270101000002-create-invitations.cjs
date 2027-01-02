'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.query(
      'CREATE TYPE "InvitationRole" AS ENUM (\'ADMIN\', \'MANAGER\', \'TRAINEE\');',
    );
    await queryInterface.sequelize.query(
      'CREATE TYPE "InvitationStatus" AS ENUM (\'PENDING\', \'ACCEPTED\', \'EXPIRED\', \'REVOKED\');',
    );

    await queryInterface.createTable('Invitations', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false,
      },
      email: {
        type: Sequelize.STRING(150),
        allowNull: false,
      },
      role: {
        type: '"InvitationRole"',
        allowNull: false,
      },
      invitedById: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'Users',
          key: 'id',
        },
        onDelete: 'RESTRICT',
        onUpdate: 'CASCADE',
      },
      tokenHash: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },
      status: {
        type: '"InvitationStatus"',
        allowNull: false,
        defaultValue: 'PENDING',
      },
      expiresAt: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      acceptedAt: {
        type: Sequelize.DATE,
        allowNull: true,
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

    await queryInterface.addIndex('Invitations', ['tokenHash'], {
      unique: true,
      name: 'unique_invitation_token_hash',
    });
    await queryInterface.addIndex('Invitations', ['email'], {
      name: 'invitations_email_idx',
    });
    await queryInterface.addIndex('Invitations', ['status'], {
      name: 'invitations_status_idx',
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('Invitations');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "InvitationStatus";');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "InvitationRole";');
  },
};
