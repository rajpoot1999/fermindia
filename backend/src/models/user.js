/**
 * User model.
 *
 * Roles:
 *   - customer : end user placing orders / design enquiries
 *   - designer : Fern India interior designer
 *   - admin    : internal admin / staff
 */

const bcrypt = require('bcrypt');

module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define(
    'User',
    {
      id: {
        type: DataTypes.INTEGER.UNSIGNED,
        primaryKey: true,
        autoIncrement: true,
      },
      uuid: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        unique: true,
        allowNull: false,
      },
      name: {
        type: DataTypes.STRING(120),
        allowNull: false,
      },
      email: {
        type: DataTypes.STRING(160),
        allowNull: false,
        unique: true,
        validate: { isEmail: true },
      },
      phone: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
      password_hash: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      role: {
        type: DataTypes.ENUM('customer', 'designer', 'admin'),
        allowNull: false,
        defaultValue: 'customer',
      },
      is_active: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
      last_login_at: {
        type: DataTypes.DATE,
        allowNull: true,
      },
    },
    {
      tableName: 'users',
      underscored: true,
      timestamps: true,
      defaultScope: {
        attributes: { exclude: ['password_hash'] },
      },
      scopes: {
        withPassword: {
          attributes: { include: ['password_hash'] },
        },
      },
    },
  );

  // Instance methods
  User.prototype.verifyPassword = async function (plainPassword) {
    return bcrypt.compare(plainPassword, this.password_hash);
  };

  User.prototype.toSafeJSON = function () {
    const json = this.toJSON();
    delete json.password_hash;
    return json;
  };

  // Static helper to hash passwords consistently
  User.hashPassword = async function (plain) {
    const rounds = parseInt(process.env.BCRYPT_SALT_ROUNDS, 10) || 10;
    return bcrypt.hash(plain, rounds);
  };

  // Associations
  User.associate = (models) => {
    // Example (uncomment once Project model is created):
    // User.hasMany(models.Project, { foreignKey: 'customer_id', as: 'projects' });
  };

  return User;
};
