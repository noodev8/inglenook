/**
 * Venue data, fetched from the Venue Manager API.
 *
 * Every call falls back to safe Inglenook defaults if the API is unreachable,
 * so the site always renders. Responses are cached for a few minutes, so
 * changes made in the Venue Manager admin (hours, menus, gallery) appear
 * without a rebuild.
 */

import type { VenueInfo, OpeningHours, Menu, MenuImage, Special, GalleryResponse } from '@/types'
import { fallbackVenueInfo, fallbackOpeningHours } from '@/lib/data/fallback'

const API_URL = process.env.API_URL || 'http://localhost:3017'
const VENUE_ID = parseInt(process.env.VENUE_ID || '2', 10)

/** How long (seconds) API responses are reused before being refreshed. */
const REVALIDATE_SECONDS = 300

/** The gallery is capped at this many images in the admin. */
export const GALLERY_MAX = 30

async function apiCall<T>(endpoint: string, body: object): Promise<T | null> {
  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      next: { revalidate: REVALIDATE_SECONDS },
    })
    const data = await response.json()
    if (data.return_code === 'SUCCESS') return data as T
    console.error(`Venue API error on ${endpoint}:`, data.return_code, data.message)
    return null
  } catch (error) {
    console.error(`Venue API unreachable on ${endpoint}:`, error)
    return null
  }
}

export async function getVenueInfo(): Promise<VenueInfo> {
  const data = await apiCall<{ venue: VenueInfo }>('/api/venue/get_venue', { venue_id: VENUE_ID })
  return data?.venue || fallbackVenueInfo
}

export async function getOpeningHours(): Promise<OpeningHours> {
  const data = await apiCall<{ hours: OpeningHours }>('/api/hours/get_hours', { venue_id: VENUE_ID })
  return data?.hours || fallbackOpeningHours
}

/** All active menus (regular and event), in the order set in the admin. */
export async function getMenus(): Promise<Menu[]> {
  const data = await apiCall<{
    menus: Array<Menu & { type?: string; images?: MenuImage[] }>
  }>('/api/menus/get_menus', { venue_id: VENUE_ID })

  return (data?.menus || [])
    .map((menu) => ({
      ...menu,
      isEvent: menu.type === 'event',
      images: [...(menu.images || [])].sort((a, b) => a.sortOrder - b.sortOrder),
      sections: menu.sections || [],
    }))
    .filter((menu) => menu.isActive)
    .sort((a, b) => a.sortOrder - b.sortOrder)
}

/** Current specials, in the order set in the admin. Empty when there are none. */
export async function getSpecials(): Promise<Special[]> {
  const data = await apiCall<{ specials: Special[] }>('/api/specials/get_specials', { venue_id: VENUE_ID })

  return (data?.specials || [])
    .filter((special) => special.isActive !== false)
    .map((special) => ({
      ...special,
      images: [...(special.images || [])].sort((a, b) => a.sortOrder - b.sortOrder),
    }))
    .sort((a, b) => a.sortOrder - b.sortOrder)
}

export async function getGalleryImages(limit = GALLERY_MAX): Promise<GalleryResponse> {
  const data = await apiCall<{
    totalCount: number
    images: Array<{ id: string; imageUrl: string; caption: string; sortOrder: number }>
  }>('/api/gallery/get_gallery', { venue_id: VENUE_ID, limit, offset: 0 })

  if (!data?.images?.length) return { images: [], totalCount: 0 }

  return {
    images: [...data.images]
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map((img) => ({
        id: img.id,
        src: img.imageUrl,
        alt: img.caption || 'Inside the Inglenook Café, Welshpool',
        caption: img.caption || undefined,
        sortOrder: img.sortOrder,
      })),
    totalCount: data.totalCount,
  }
}
