const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const Milestone = sequelize.define(
    "Milestone",
    {
      title: { type: DataTypes.STRING, allowNull: false },
      description: { type: DataTypes.TEXT },
      completed: { type: DataTypes.BOOLEAN, defaultValue: false },
    },
    { timestamps: true }
  );

  Milestone.associate = (models) => {
    Milestone.belongsTo(models.Project, {
      foreignKey: "projectId",
      as: "project",
    });
  };

  return Milestone;
};
