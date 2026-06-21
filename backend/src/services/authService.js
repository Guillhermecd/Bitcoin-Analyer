import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

import db from '../config/database.js';
import ApiError from '../utils/ApiError.js';

export const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-bitcoin-fibonacci-troque-em-producao';
const JWT_EXPIRES_IN = '7d';
const SALT_ROUNDS = 10;

export const hashPassword = (plainPassword) => bcrypt.hash(plainPassword, SALT_ROUNDS);

export const comparePassword = (plainPassword, hash) => bcrypt.compare(plainPassword, hash);

export const generateToken = (user) =>
  jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });

/** Cria um novo usuário e retorna { token, user }. Lança ApiError em validação/conflito. */
export const registerUser = async ({ name, email, password }) => {
  if (!name || !email || !password) {
    throw new ApiError(400, 'Nome, email e senha são obrigatórios');
  }

  const normalizedEmail = String(email).trim().toLowerCase();
  const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(normalizedEmail);

  if (existing) {
    throw new ApiError(409, 'Este email já está cadastrado');
  }

  const passwordHash = await hashPassword(password);
  const result = db
    .prepare('INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)')
    .run(name.trim(), normalizedEmail, passwordHash);

  const user = { id: result.lastInsertRowid, name: name.trim(), email: normalizedEmail };
  const token = generateToken(user);

  return { token, user };
};

/** Autentica um usuário e retorna { token, user }. Lança ApiError em validação/credencial inválida. */
export const loginUser = async ({ email, password }) => {
  if (!email || !password) {
    throw new ApiError(400, 'Email e senha são obrigatórios');
  }

  const normalizedEmail = String(email).trim().toLowerCase();
  const row = db.prepare('SELECT * FROM users WHERE email = ?').get(normalizedEmail);

  if (!row) {
    throw new ApiError(401, 'Email ou senha inválidos');
  }

  const passwordMatches = await comparePassword(password, row.password_hash);
  if (!passwordMatches) {
    throw new ApiError(401, 'Email ou senha inválidos');
  }

  const user = { id: row.id, name: row.name, email: row.email };
  const token = generateToken(user);

  return { token, user };
};

/** Busca os dados públicos de um usuário pelo id. Lança ApiError(404) se não existir. */
export const getUserById = (id) => {
  const row = db.prepare('SELECT id, name, email, created_at FROM users WHERE id = ?').get(id);

  if (!row) {
    throw new ApiError(404, 'Usuário não encontrado');
  }

  return row;
};
