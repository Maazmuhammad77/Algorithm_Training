// Users — stores all organization users and their permanent organizational roles.
// Team Lead is NOT an organizational role (see docs/database-design.md §3.1).
export default (sequelize, DataTypes) => {
  const User = sequelize.define(
    'User',
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
        allowNull: false,
      },
      name: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      email: {
        type: DataTypes.STRING(150),
        allowNull: false,
        unique: true,
        validate: {
          isEmail: true,
        },
      },
      password: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      role: {
        type: DataTypes.ENUM('OWNER', 'ADMIN', 'MANAGER', 'TRAINEE'),
        allowNull: false,
      },
      isActive: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
      },
    },
    {
      tableName: 'Users',
      underscored: false,
      freezeTableName: true,
    },
  );

  User.associate = (db) => {
    User.hasMany(db.Invitation, {
      foreignKey: 'invitedById',
      as: 'invitationsSent',
    });
  };

  return User;
};
