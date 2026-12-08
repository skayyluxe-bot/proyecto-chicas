import type { skinTones } from '../../data/makeupGuides'

type Point = readonly [x: number, y: number]
type Pair = readonly [Point, Point]
type SkinToneLabel = (typeof skinTones)[number]['label']

export interface Portrait {
  file: string
  author: string
  photoId: string
  eyes: Pair
  cheeks: Pair
  lips: Point
  featureScale: number
}

// Coordinates use the reference crop at 240 × 300 and scale with the image.
export const applicationPortraits: Record<SkinToneLabel, Portrait> = {
  Clara: {
    file: 'clara.jpg', author: 'Muthia Ashifa Salsabella', photoId: 'NXEi84bhtq0',
    eyes: [[75, 69], [176, 66]], cheeks: [[69, 121], [188, 118]], lips: [130, 181], featureScale: 1,
  },
  'Media clara': {
    file: 'media-clara.jpg', author: 'Vitaly Gariev', photoId: '7wmraOJCnyQ',
    eyes: [[78, 82], [167, 83]], cheeks: [[61, 127], [187, 129]], lips: [122, 177], featureScale: 1,
  },
  Media: {
    file: 'media.jpg', author: 'Vitaly Gariev', photoId: '5V6takmtNUM',
    eyes: [[87, 70], [176, 82]], cheeks: [[65, 119], [185, 138]], lips: [126, 172], featureScale: 1,
  },
  Morena: {
    file: 'morena.jpg', author: 'Gideon Hezekiah', photoId: 'FYxhALJcywI',
    eyes: [[101, 87], [159, 87]], cheeks: [[94, 116], [169, 113]], lips: [130, 141], featureScale: 0.72,
  },
  Profunda: {
    file: 'profunda.jpg', author: 'WALL KURT', photoId: 'uoaxBxkGNBQ',
    eyes: [[54, 125], [144, 124]], cheeks: [[48, 172], [156, 174]], lips: [92, 226], featureScale: 1,
  },
}
