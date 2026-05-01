const fs = require('fs')
const path = require('path')

const DATA_DIR = path.join(process.cwd(), '.data')
const WORDS_FILE = path.join(DATA_DIR, 'words.json')

function ensureData() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR)
  if (!fs.existsSync(WORDS_FILE)) fs.writeFileSync(WORDS_FILE, '[]')
}

async function readWords() {
  ensureData()
  const raw = fs.readFileSync(WORDS_FILE, 'utf8')
  try { return JSON.parse(raw) } catch { return [] }
}

async function writeWords(list) {
  ensureData()
  fs.writeFileSync(WORDS_FILE, JSON.stringify(list, null, 2))
}

// If DATABASE_URL is provided, use pg pool; otherwise use file storage for dev
if (process.env.DATABASE_URL) {
  const { Pool } = require('pg')
  const pool = new Pool({ connectionString: process.env.DATABASE_URL })
  module.exports = {
    getAllWords: async () => {
      const res = await pool.query('SELECT * FROM words ORDER BY errors DESC, appearances DESC')
      return res.rows
    },
    upsertWord: async ({ word, phonetic, meaning, examples }) => {
      const text = `INSERT INTO words (word, phonetic, meaning, examples, appearances, errors)
      VALUES ($1,$2,$3,$4,1,0)
      ON CONFLICT (word) DO UPDATE SET appearances = words.appearances + 1`;
      await pool.query(text, [word, phonetic, meaning, JSON.stringify(examples)])
    }
  }
} else {
  module.exports = {
    getAllWords: async () => {
      return await readWords()
    },
    upsertWord: async ({ word, phonetic, meaning, examples, incrementError=false }) => {
      const list = await readWords()
      const idx = list.findIndex(w => w.word === word)
      if (idx === -1) {
        list.push({ word, phonetic, meaning, examples, appearances: 1, errors: incrementError ? 1 : 0 })
      } else {
        list[idx].appearances = (list[idx].appearances || 0) + 1
        list[idx].phonetic = phonetic || list[idx].phonetic
        list[idx].meaning = meaning || list[idx].meaning
        list[idx].examples = examples || list[idx].examples
        if (incrementError) list[idx].errors = (list[idx].errors||0) + 1
      }
      await writeWords(list)
    },
    modifyErrors: async (word, delta) => {
      const list = await readWords()
      const idx = list.findIndex(w => w.word === word)
      if (idx === -1) return null
      list[idx].errors = Math.max(0, (list[idx].errors||0) + delta)
      await writeWords(list)
      return list[idx]
    }
  }
}
