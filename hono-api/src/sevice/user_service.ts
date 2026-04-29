import { users } from "../db"

export const createUser = (data: any) => {
  const user = { id: users.length + 1, ...data }
  users.push(user)
  return user
}

export const getUsers = () => users