import db from "#db/client";
import bcrypt from "bcrypt"

export async function createUsers({username, password}) {
      const sql = `
  INSERT INTO users
    (username, password)
  VALUES
    ($1, $2)
  RETURNING *
  `;
    const hashedPass = await bcrypt.hash(password, 10)
    const response = await db.query(sql, [username, hashedPass])
    return response.rows[0]
}

export async function getUserByUsername({username, password}) {
    const SQL = `
    SELECT * FROM users
    WHERE username = $1
    `;
    const {rows} = await db.query(SQL, [username])
    const user = rows[0]
    if (!user) return null
    

    const verified = await bcrypt.compare(password, user.password)
    return verified ? user : null;
};
export async function getUserById(id) {
  const { rows: [user] } = await db.query(`SELECT * FROM users WHERE id = $1`, [id]);
  return user ?? null;
}
