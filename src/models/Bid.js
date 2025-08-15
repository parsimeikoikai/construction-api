const { DataTypes } = require('sequelize');
  
  module.exports = (sequelize) => {
    const Bid = sequelize.define('Bid', {
      price: { type: DataTypes.DOUBLE, allowNull: false },
      estimatedDuration: { type: DataTypes.STRING, allowNull: false },
      status: { type: DataTypes.STRING, allowNull: false, defaultValue: 'open' }
    }, { timestamps: true });
  
    Bid.associate = (models) => {
      Bid.belongsTo(models.Project, { foreignKey: 'projectId', as: 'project' });
      Bid.belongsTo(models.User, { foreignKey: 'contractorId', as: 'contractor' }); // Add this
    };
  
    return Bid;
  };
  