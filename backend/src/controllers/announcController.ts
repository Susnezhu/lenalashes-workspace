
import type { Request, Response } from 'express'

import Announcement from '../models/announcement.js'
import type { NextFunction } from 'express-serve-static-core'

// GET /api/announcement
export const getAllAnnouncements = async (req: Request, res: Response) => {
  try {
    const announcements = await Announcement.findAll({
      attributes: [
        'id',
        'title',
        'description',
        'isActive',
      ],
    })

    return res.status(200).json(announcements)
  } catch (error) {
    console.error('Get announcements error:', error)

    return res.status(500).json({ message: 'Failed to fetch announcements' })
  }
}

// GET /api/announcement/:id
export const getAnnouncement = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id)
    
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: 'Invalid announcement ID' })
    }

    const announcement = await Announcement.findByPk(id, {
      attributes: [
        'id',
        'title',
        'description',
        'isActive'
      ]
    })

    if (!announcement) {
      return res.status(404).json({
        message: 'Announcement not found',
      })
    }

    return res.status(200).json(announcement)
  } catch (error) {
    console.error('Get announcements error:', error)
    return res.status(500).json({ message: 'Failed to fetch announcements' })
  }
}


// POST /api/announcement
export const createAnnouncement = async (req: Request, res: Response) => {
  try {
    const {
      title,
      description,
    } = req.body

    const announcement = await Announcement.create(
      {
        title: title.trim(),
        description: description.trim(),
        isActive: true,
      }
    )

    return res.status(201).json({
      message: 'announcement created successfully',
      announcement: {
        id: announcement.id,
        name: announcement.title,
        role: announcement.description,
        isActive: announcement.isActive,
      },
    })
  } catch (error) {
    console.error('Get announcements error:', error)
    return res.status(500).json({ message: 'Failed to create announcement' })
  }
}


// PUT /api/announcement/:id
export const deactivateAnnouncement = async (req: Request, res: Response, next:NextFunction) => {
  try {

    const id = Number(req.params.id)
    
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: 'Invalid announcement ID' })
    }

    const announcement = await Announcement.findByPk(id, {
      attributes: [
        'id',
        'isActive'
      ]
    })

    if (!announcement) {
      return res.status(404).json({
        message: 'Announcement not found',
      })
    }

    const { isActive } = req.body

    if (typeof isActive !== 'boolean') {
      return res.status(400).json({
        message: 'isActive must be a boolean'
      })
    }

    announcement.isActive = isActive

    await announcement.save()

    return res.status(200).json(announcement)

  } catch (error) {
    console.error('Get announcements error:', error)
    return res.status(500).json({ message: 'Failed to deactivate/activate announcement' })
  }
}