const fs = require('fs')
const path = require('path')
const { Client } = require('pg')

async function main() {
  const url = process.env.DATABASE_URL
  if (!url) {
    console.error('请先设置 DATABASE_URL 环境变量')
    process.exit(1)
  }
  const sql = fs.readFileSync(path.join(__dirname, '..', 'db', 'schema.sql'), 'utf8')
  const client = new Client({ connectionString: url })
  await client.connect()
  await client.query(sql)
  await client.end()
  console.log('数据库表创建完成')
}

main().catch(err=>{ console.error(err); process.exit(1) })
