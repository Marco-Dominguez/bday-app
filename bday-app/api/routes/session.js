import { Router } from 'express'
import pool from '../database.js'

const router = Router()

// GET /api/session/:sessionId — upsert + return row
router.get('/:sessionId', async (req, res) => {
  const { sessionId } = req.params
  try {
    await pool.execute(
      `INSERT INTO app_state (session_id, unwrapped, discovered)
       VALUES (?, 0, '{}')
       ON DUPLICATE KEY UPDATE session_id = session_id`,
      [sessionId]
    )
    const [rows] = await pool.execute(
      'SELECT unwrapped, discovered FROM app_state WHERE session_id = ?',
      [sessionId]
    )
    const row = rows[0]
    res.json({
      unwrapped: Boolean(row.unwrapped),
      discovered: typeof row.discovered === 'string' ? JSON.parse(row.discovered) : row.discovered,
    })
  } catch (err) {
    console.error('GET /api/session error:', err)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// PUT /api/session/:sessionId — update unwrapped and/or discovered
router.put('/:sessionId', async (req, res) => {
  const { sessionId } = req.params
  const { unwrapped, discovered } = req.body

  try {
    const fields = []
    const values = []

    if (unwrapped !== undefined) {
      fields.push('unwrapped = ?')
      values.push(unwrapped ? 1 : 0)
    }
    if (discovered !== undefined) {
      fields.push('discovered = ?')
      values.push(JSON.stringify(discovered))
    }

    if (fields.length === 0) {
      return res.status(400).json({ error: 'No fields to update' })
    }

    // Upsert: create row if it doesn't exist, then update
    await pool.execute(
      `INSERT INTO app_state (session_id, unwrapped, discovered)
       VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE ${fields.join(', ')}`,
      [
        sessionId,
        unwrapped ? 1 : 0,
        discovered ? JSON.stringify(discovered) : '{}',
        ...values,
      ]
    )

    res.json({ ok: true })
  } catch (err) {
    console.error('PUT /api/session error:', err)
    res.status(500).json({ error: 'Internal server error' })
  }
})

export default router
