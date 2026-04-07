import { Router } from 'express'
import pool from '../database.js'

const router = Router()

// GET /api/gifts/:sessionId — upsert + return row
router.get('/:sessionId', async (req, res) => {
  const { sessionId } = req.params
  try {
    await pool.execute(
      `INSERT INTO gifts_state (session_id, unwrapped_gifts)
       VALUES (?, '[]')
       ON DUPLICATE KEY UPDATE session_id = session_id`,
      [sessionId]
    )
    const [rows] = await pool.execute(
      'SELECT unwrapped_gifts, cine_date, cine_movie, cine_showtime, cena_date, cena_restaurant, dq_flavor, dq_confirmed, suegra_step FROM gifts_state WHERE session_id = ?',
      [sessionId]
    )
    const row = rows[0]
    res.json({
      unwrapped_gifts: typeof row.unwrapped_gifts === 'string' ? JSON.parse(row.unwrapped_gifts) : row.unwrapped_gifts,
      cine_date: row.cine_date,
      cine_movie: row.cine_movie,
      cine_showtime: row.cine_showtime,
      cena_date: row.cena_date,
      cena_restaurant: row.cena_restaurant,
      dq_flavor: row.dq_flavor,
      dq_confirmed: Boolean(row.dq_confirmed),
      suegra_step: row.suegra_step,
    })
  } catch (err) {
    console.error('GET /api/gifts error:', err)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// PUT /api/gifts/:sessionId — update any fields
router.put('/:sessionId', async (req, res) => {
  const { sessionId } = req.params
  const { unwrapped_gifts, cine_date, cine_movie, cine_showtime, cena_date, cena_restaurant, dq_flavor, dq_confirmed, suegra_step } = req.body

  try {
    const fields = []
    const values = []

    if (unwrapped_gifts !== undefined) {
      fields.push('unwrapped_gifts = ?')
      values.push(JSON.stringify(unwrapped_gifts))
    }
    if (cine_date !== undefined) {
      fields.push('cine_date = ?')
      values.push(cine_date)
    }
    if (cine_movie !== undefined) {
      fields.push('cine_movie = ?')
      values.push(cine_movie)
    }
    if (cine_showtime !== undefined) {
      fields.push('cine_showtime = ?')
      values.push(cine_showtime)
    }
    if (cena_date !== undefined) {
      fields.push('cena_date = ?')
      values.push(cena_date)
    }
    if (cena_restaurant !== undefined) {
      fields.push('cena_restaurant = ?')
      values.push(cena_restaurant)
    }
    if (dq_flavor !== undefined) {
      fields.push('dq_flavor = ?')
      values.push(dq_flavor)
    }
    if (dq_confirmed !== undefined) {
      fields.push('dq_confirmed = ?')
      values.push(dq_confirmed ? 1 : 0)
    }
    if (suegra_step !== undefined) {
      fields.push('suegra_step = ?')
      values.push(suegra_step)
    }

    if (fields.length === 0) {
      return res.status(400).json({ error: 'No fields to update' })
    }

    await pool.execute(
      `INSERT INTO gifts_state (session_id, unwrapped_gifts, cine_date, cine_movie, cine_showtime, cena_date, cena_restaurant, dq_flavor, dq_confirmed, suegra_step)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE ${fields.join(', ')}`,
      [
        sessionId,
        unwrapped_gifts ? JSON.stringify(unwrapped_gifts) : '[]',
        cine_date || null,
        cine_movie || null,
        cine_showtime || null,
        cena_date || null,
        cena_restaurant || null,
        dq_flavor || null,
        dq_confirmed ? 1 : 0,
        suegra_step ?? 0,
        ...values,
      ]
    )

    res.json({ ok: true })
  } catch (err) {
    console.error('PUT /api/gifts error:', err)
    res.status(500).json({ error: 'Internal server error' })
  }
})

export default router
