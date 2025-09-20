
const { DataTypes, Model } = require('sequelize');
const sequelize = require('../utils/db');

class Sweet extends Model {}
Sweet.init({
  name: { type: DataTypes.STRING, allowNull: false },
  category: { type: DataTypes.STRING, allowNull: false },
  price: { type: DataTypes.FLOAT, allowNull: false },
  quantity: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 }
}, { sequelize, modelName: 'Sweet' });

module.exports = Sweet;
