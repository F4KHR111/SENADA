'use strict'

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('users', 'microsoft_email', {
      type:      Sequelize.STRING,
      allowNull: true,
    })
    await queryInterface.addColumn('users', 'microsoft_oid', {
      type:      Sequelize.STRING,
      allowNull: true,
    })
  },

  async down(queryInterface) {
    await queryInterface.removeColumn('users', 'microsoft_oid')
    await queryInterface.removeColumn('users', 'microsoft_email')
  },
}
