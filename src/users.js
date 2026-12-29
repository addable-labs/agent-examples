import { isValidDate } from "./dates.js";

// Returns one message per field that is wrong, or an empty object.
export function checkUser(user) {
  const text = (value) => (typeof value === "string" ? value : "");
  const errors = {};
  if (!text(user.name).trim()) errors.name = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+$/.test(text(user.email))) errors.email = "Enter an email address.";
  if (!isValidDate(text(user.birthDate))) errors.birthDate = "Enter a date as YYYY-MM-DD.";
  return errors;
}

export function addUser(db, user) {
  const errors = checkUser(user);
  if (Object.keys(errors).length > 0) return { errors };

  const { lastInsertRowid } = db
    .prepare("INSERT INTO users (name, email, birth_date, created_at) VALUES (?, ?, ?, ?)")
    .run(user.name.trim(), user.email, user.birthDate, new Date().toISOString());
  return { id: Number(lastInsertRowid) };
}
