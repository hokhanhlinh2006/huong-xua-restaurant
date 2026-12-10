import bunCha from '../assets/food/vietnamese-bun-cha.webp'
import heroMeal from '../assets/hero/hero-meal-concept.jpg'
import vietnameseFamilyMeal from '../assets/food/vietnamese-family-meal-intro.webp'
import noodleBowl from '../assets/food/vietnamese-noodle-bowl.webp'
import pho from '../assets/food/vietnamese-pho.webp'
import riceDish from '../assets/food/rice-dish.jpg'
import seafood from '../assets/food/seafood.jpg'

type CategoryImage = { src: string; alt: string } | null

const categoryImages: Record<string, CategoryImage> = {
  'cat-01': null,
  'cat-02': {
    src: bunCha,
    alt: 'Ảnh món Việt đại diện cho nhóm món thịt, không xác nhận một món trong thực đơn.',
  },
  'cat-03': {
    src: seafood,
    alt: 'Ảnh hải sản đại diện cho nhóm cá và hải sản, không xác nhận món cụ thể.',
  },
  'cat-04': null,
  'cat-05': {
    src: pho,
    alt: 'Ảnh món nước Việt đại diện cho danh mục, không xác nhận một món cụ thể.',
  },
  'cat-06': {
    src: riceDish,
    alt: 'Ảnh món cơm Việt đại diện cho danh mục, không xác nhận một món cụ thể.',
  },
  'cat-07': null,
  'cat-08': null,
}

export const brandImages = {
  hero: heroMeal,
  intro: vietnameseFamilyMeal,
  story: bunCha,
  experience: noodleBowl,
  categories: categoryImages,
  featured: {
    MT001: {
      src: null,
      alt: 'Ảnh đúng món Thịt kho tàu đang chờ được bổ sung.',
    },
    HS003: {
      src: null,
      alt: 'Ảnh đúng món Tôm rang thịt đang chờ được bổ sung.',
    },
    RP003: {
      src: null,
      alt: 'Ảnh đúng món Rau củ luộc kho quẹt đang chờ được bổ sung.',
    },
    CN001: {
      src: null,
      alt: 'Ảnh đúng món Canh cua rau đay đang chờ được bổ sung.',
    },
    CM002: {
      src: null,
      alt: 'Ảnh đúng món Cơm rang dưa bò đang chờ được bổ sung.',
    },
  },
} as const
