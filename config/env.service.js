import dotenv from "dotenv"
import path from "path"

dotenv.config({ path: path.resolve('./config/.env') })

const database_url = process.env.DATA_BASE_URL
const port = process.env.PORT
const jwt = process.env.JWT_KEY
const salt = Number(process.env.SALT)
const mood =process.env.MOOD
export const env = {
    port, database_url,jwt,salt,mood
}

