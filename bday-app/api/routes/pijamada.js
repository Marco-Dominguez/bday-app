import { Router } from 'express'
import pool from '../database.js'

const router = Router()

// GET /api/pijamada/:sessionId — upsert + return row
router.get('/:sessionId', async (req, res) => {
  const { sessionId } = req.params
  try {
    await pool.execute(
      `INSERT INTO pijamada_state (session_id, selections)
       VALUES (?, '{}')
       ON DUPLICATE KEY UPDATE session_id = session_id`,
      [sessionId]
    )
    const [rows] = await pool.execute(
      'SELECT selections, date, time FROM pijamada_state WHERE session_id = ?',
      [sessionId]
    )
    const row = rows[0]
    res.json({
      selections: typeof row.selections === 'string' ? JSON.parse(row.selections) : row.selections,
      date: row.date,
      time: row.time,
    })
  } catch (err) {
    console.error('GET /api/pijamada error:', err)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// PUT /api/pijamada/:sessionId — update selections, date, time
router.put('/:sessionId', async (req, res) => {
  const { sessionId } = req.params
  const { selections, date, time } = req.body

  try {
    const fields = []
    const values = []

    if (selections !== undefined) {
      fields.push('selections = ?')
      values.push(JSON.stringify(selections))
    }
    if (date !== undefined) {
      fields.push('date = ?')
      values.push(date)
    }
    if (time !== undefined) {
      fields.push('time = ?')
      values.push(time)
    }

    if (fields.length === 0) {
      return res.status(400).json({ error: 'No fields to update' })
    }

    await pool.execute(
      `INSERT INTO pijamada_state (session_id, selections, date, time)
       VALUES (?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE ${fields.join(', ')}`,
      [
        sessionId,
        selections ? JSON.stringify(selections) : '{}',
        date || null,
        time || null,
        ...values,
      ]
    )

    res.json({ ok: true })
  } catch (err) {
    console.error('PUT /api/pijamada error:', err)
    res.status(500).json({ error: 'Internal server error' })
  }
})

export default router
