'use strict'

export default (sequelize, DataTypes) => {
  const PartnerDetails = sequelize.define('PartnerDetails', {
    id: {
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
      type: DataTypes.INTEGER
    },
    // userId: {
    //   type: DataTypes.BIGINT,
    //   allowNull: false
    // },
    firstName: {
      type: DataTypes.STRING,
      allowNull: false
    },
    lastName: {
      type: DataTypes.STRING,
      allowNull: false
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isEmail: true
      }
    },
    companyName: {
      type: DataTypes.STRING,
      allowNull: false
    },
    comment: {
      type: DataTypes.STRING,
      allowNull: false
    },
    partnerType: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isIn: [['affiliate', 'investor']]
      }
    }
  }, {
    sequelize,
    underscored: true,
    tableName: 'partner_details',
    schema: 'public',
    timestamps: true
  })
  // PartnerDetails.associate = function (model) {
  //   PartnerDetails.belongsTo(model.User, {
  //     foreignKey: 'userId',
  //     as: 'user'
  //   })
  // }

  return PartnerDetails
}
