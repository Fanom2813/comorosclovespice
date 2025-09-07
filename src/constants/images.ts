// Image constants following Astro best practices
// Using high-quality Unsplash images as placeholders

export const IMAGES = {
  // Hero backgrounds
  HERO_PLANTATION: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=1920&h=1080',
  
  // Production process
  PROCESS: {
    HARVEST: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600&h=400',
    DRYING: 'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=600&h=400',
    SORTING: 'https://images.unsplash.com/photo-1559181567-c3190ca9959b?w=600&h=400',
    PACKAGING: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=400',
    QUALITY_CONTROL: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=600&h=400',
    EXPORT: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400'
  },
  
  // Products
  PRODUCTS: {
    CLOVE_SPICES: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=300&h=300',
    CLOVE_STEMS: 'https://images.unsplash.com/photo-1517976487492-5750f3195933?w=300&h=300'
  }
} as const;

// Alt text constants for accessibility
export const ALT_TEXTS = {
  fr: {
    HERO_PLANTATION: 'Plantation de clous de girofle des Comores',
    PROCESS: {
      HARVEST: 'Récolte de clous de girofle à la main',
      DRYING: 'Séchage naturel des clous de girofle au soleil',
      SORTING: 'Tri et sélection manuelle des clous de girofle',
      PACKAGING: 'Conditionnement professionnel des épices',
      QUALITY_CONTROL: 'Contrôle qualité et tests en laboratoire',
      EXPORT: 'Export et livraison internationale'
    },
    PRODUCTS: {
      CLOVE_SPICES: 'Clous de girofle séchés de qualité premium',
      CLOVE_STEMS: 'Tiges de clou de girofle pour usage industriel'
    }
  },
  en: {
    HERO_PLANTATION: 'Comoros clove plantation',
    PROCESS: {
      HARVEST: 'Hand-picked fresh cloves harvest',
      DRYING: 'Natural sun drying of cloves',
      SORTING: 'Manual sorting and selection of cloves',
      PACKAGING: 'Professional spice packaging',
      QUALITY_CONTROL: 'Quality control and laboratory testing',
      EXPORT: 'International export and delivery'
    },
    PRODUCTS: {
      CLOVE_SPICES: 'Premium quality dried clove spices',
      CLOVE_STEMS: 'Clove stems for industrial use'
    }
  },
  ar: {
    HERO_PLANTATION: 'مزرعة القرنفل في جزر القمر',
    PROCESS: {
      HARVEST: 'حصاد القرنفل الطازج يدوياً',
      DRYING: 'تجفيف طبيعي للقرنفل بأشعة الشمس',
      SORTING: 'فرز وانتقاء يدوي للقرنفل',
      PACKAGING: 'تعبئة احترافية للتوابل',
      QUALITY_CONTROL: 'مراقبة الجودة والاختبار في المختبر',
      EXPORT: 'تصدير وتسليم دولي'
    },
    PRODUCTS: {
      CLOVE_SPICES: 'توابل القرنفل المجففة عالية الجودة',
      CLOVE_STEMS: 'سيقان القرنفل للاستخدام الصناعي'
    }
  }
} as const;

// Responsive image sizes for different breakpoints
export const RESPONSIVE_SIZES = {
  HERO: '100vw',
  PROCESS_CARD: '(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw',
  PRODUCT_ICON: '80px',
  GALLERY_GRID: '(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw'
} as const;

// Image quality presets
export const QUALITY_PRESETS = {
  HIGH: 90,
  MEDIUM: 80,
  LOW: 60
} as const;