// Invitations — stores invitations for users allowed to join the organization.
// Tokens are stored as hashes only. See docs/database-design.md §3.2.
export default (sequelize, DataTypes) => {
  const Invitation = sequelize.define(
    'Invitation',
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
        allowNull: false,
      },
      email: {
        type: DataTypes.STRING(150),
        allowNull: false,
        validate: {
          isEmail: true,
        },
      },
      role: {
        type: DataTypes.ENUM('ADMIN', 'MANAGER', 'TRAINEE'),
        allowNull: false,
      },
      invitedById: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
          model: 'Users',
          key: 'id',
        },
        onDelete: 'RESTRICT',
        onUpdate: 'CASCADE',
      },
      tokenHash: {
        type: DataTypes.STRING(255),
        allowNull: false,
        unique: true,
      },
      status: {
        type: DataTypes.ENUM('PENDING', 'ACCEPTED', 'EXPIRED', 'REVOKED'),
        allowNull: false,
        defaultValue: 'PENDING',
      },
      expiresAt: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      acceptedAt: {
        type: DataTypes.DATE,
        allowNull: true,
      },
    },
    {
      tableName: 'Invitations',
      underscored: false,
      freezeTableName: true,
    },
  );

  Invitation.associate = (db) => {
    Invitation.belongsTo(db.User, {
      foreignKey: 'invitedById',
      as: 'invitedBy',
    });
  };

  return Invitation;
};
