
import { Router } from 'express'

import {
  getAllAnnouncements,
  getAnnouncement,
  createAnnouncement,
  deactivateAnnouncement,
} from '../controllers/announcController.js'

const router = Router()

router.get(
  '/',
  getAllAnnouncements,
)

router.get(
  '/:id',
  getAnnouncement,
)

router.post(
  '/',
  createAnnouncement,
)

router.put(
  '/:id',
  deactivateAnnouncement,
)

export default router
