const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const ProductImage = sequelize.define(
  "ProductImage",
  {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },

    product_id: {
      type: DataTypes.BIGINT,
      allowNull: false,
      references: {
        model: "products",
        key: "id",
      },
    },

    color: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },

    image_url: {
      type: DataTypes.TEXT,
      allowNull: false,
    },

    alt_text: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },

    is_primary: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },

    sort_order: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
  },
  {
    tableName: "product_images",
    timestamps: true,
    underscored: true,
  }
);

module.exports = ProductImage;
