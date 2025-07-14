import { v4 as uuidv4 } from 'uuid'

export default ({
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert('host_wallets', [{
      currency_id: 1,
      owner_id: 1,
      amount: 1000,
      primary: true,
      wallet_id: uuidv4(),
      created_at: new Date(),
      updated_at: new Date()
    }, {
      currency_id: 1,
      owner_id: 2,
      amount: 1000,
      primary: true,
      wallet_id: uuidv4(),
      created_at: new Date(),
      updated_at: new Date()
    }, {
      currency_id: 1,
      owner_id: 3,
      amount: 1000,
      primary: true,
      wallet_id: uuidv4(),
      created_at: new Date(),
      updated_at: new Date()
    }
    ])
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('host_wallets')
  }
})
