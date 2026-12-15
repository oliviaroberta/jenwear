import {aboutPageType} from './aboutPage'
import {categoryType} from './category'
import {customerReviewType} from './customerReview'
import {deliveryReturnsType} from './deliveryReturns'
import {faqType} from './faq'
import {galleryItemType} from './galleryItem'
import {homePageType} from './homePage'
import {
  contentPairType,
  galleryImageType,
  imageWithAltType,
  openingHoursItemType,
  phoneNumberItemType,
  promotionalBannerType,
  heroSlideType,
} from './objects'
import {productType} from './product'
import {siteSettingsType} from './siteSettings'
import {videoWithMetadataType} from './videoWithMetadata'

export const schemaTypes = [
  // Lists
  productType,
  categoryType,
  galleryItemType,
  customerReviewType,
  faqType,
  // Single pages
  homePageType,
  aboutPageType,
  deliveryReturnsType,
  siteSettingsType,
  // Shared parts used inside the documents above
  videoWithMetadataType,
  imageWithAltType,
  galleryImageType,
  openingHoursItemType,
  contentPairType,
  phoneNumberItemType,
  promotionalBannerType,
  heroSlideType,
]
