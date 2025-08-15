const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const Project = sequelize.define(
    "Project",
    {
      title: { type: DataTypes.STRING, allowNull: false },
      description: { type: DataTypes.TEXT, allowNull: false },
      location: { type: DataTypes.STRING, allowNull: false },
    },
    { timestamps: true }
  );

  Project.associate = (models) => {
    Project.belongsTo(models.User, { foreignKey: "homeownerId", as: "owner" });
    Project.hasMany(models.Bid, { foreignKey: "projectId", as: "bids" });
    Project.hasMany(models.Milestone, {
      foreignKey: "projectId",
      as: "milestones",
    });
  };

  return Project;
};
