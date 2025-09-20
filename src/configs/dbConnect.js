import mysql from 'mysql2/promise'

let dbconnection

export const createConnection = async () => {
  if (!dbconnection) {
    try {
      // dbconnection = await mysql.createConnection({
      dbconnection = mysql.createPool({
        host: process.env.MYSQL_HOST,
        port: process.env.MYSQL_PORT, // Fixed typo here
        database: process.env.MYSQL_DATABASE,
        user: process.env.MYSQL_USER,
        password: process.env.MYSQL_PASSWORD,
        waitForConnections: true
      //connectionLimit: 10, // Adjust this based on your requirements
      //queueLimit: 0
      })

      //console.log("Database connection established.");
    } catch (error) {
      router.push('/login')
      console.error('Database connection error:', error)
      throw error // Rethrow the error for better handling
    }
  }

  return dbconnection // Return the existing connection if it exists
}
