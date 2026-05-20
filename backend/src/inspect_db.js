require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const { Sequelize } = require('sequelize');

async function inspect() {
  const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
      host: process.env.DB_HOST,
      port: process.env.DB_PORT,
      dialect: 'mysql',
      logging: false
    }
  );

  try {
    await sequelize.authenticate();
    console.log('Database connected successfully.');

    const [tables] = await sequelize.query('SHOW TABLES;');
    console.log('Existing tables:', tables);

    for (let tableObj of tables) {
      const tableName = Object.values(tableObj)[0];
      const [columns] = await sequelize.query(`DESCRIBE \`${tableName}\`;`);
      console.log(`\nTable: ${tableName}`);
      columns.forEach(col => {
        console.log(`  ${col.Field} - ${col.Type} - Null: ${col.Null} - Key: ${col.Key}`);
      });
    }

    await sequelize.close();
  } catch (err) {
    console.error('Inspection failed:', err);
  }
}

inspect();
