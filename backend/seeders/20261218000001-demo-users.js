'use strict';

const bcrypt = require('bcrypt');
const { v4: uuidv4 } = require('uuid');

/**
 * Seeds a few demo users for local dev.
 *
 * Default password for all demo users:  Password@123
 */
module.exports = {
  async up(queryInterface) {
    const hash = await bcrypt.hash('Password@123', 10);
    const now = new Date();

    await queryInterface.bulkInsert('users', [
      {
        uuid: uuidv4(),
        name: 'Admin User',
        email: 'admin@fernindia.com',
        phone: '+911234567890',
        password_hash: hash,
        role: 'admin',
        is_active: true,
        created_at: now,
        updated_at: now,
      },
      {
        uuid: uuidv4(),
        name: 'Designer One',
        email: 'designer@fernindia.com',
        phone: '+911234567891',
        password_hash: hash,
        role: 'designer',
        is_active: true,
        created_at: now,
        updated_at: now,
      },
      {
        uuid: uuidv4(),
        name: 'Test Customer',
        email: 'customer@fernindia.com',
        phone: '+911234567892',
        password_hash: hash,
        role: 'customer',
        is_active: true,
        created_at: now,
        updated_at: now,
      },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('users', {
      email: ['admin@fernindia.com', 'designer@fernindia.com', 'customer@fernindia.com'],
    });
  },
};
