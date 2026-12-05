import {CogIcon} from '@sanity/icons/Cog'
import {HomeIcon} from '@sanity/icons/Home'
import {InfoOutlineIcon} from '@sanity/icons/InfoOutline'
import {PackageIcon} from '@sanity/icons/Package'
import {type StructureResolver} from 'sanity/structure'

type SingletonType = 'homePage' | 'aboutPage' | 'deliveryReturns' | 'siteSettings'

/**
 * A page that exists once. It opens straight away in the sidebar, with no list to browse,
 * so the owner edits the page itself rather than creating new copies.
 */
function singletonItem(
  S: Parameters<StructureResolver>[0],
  schemaType: SingletonType,
  title: string,
  icon: typeof CogIcon,
) {
  return S.listItem()
    .title(title)
    .icon(icon)
    .child(S.document().schemaType(schemaType).documentId(schemaType).title(title))
}

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Jenwear')
    .items([
      S.documentTypeListItem('product').title('Products'),
      S.documentTypeListItem('category').title('Categories'),
      S.documentTypeListItem('galleryItem').title('Client Cam'),
      S.documentTypeListItem('customerReview').title('Reviews'),
      S.divider(),
      singletonItem(S, 'homePage', 'Home page', HomeIcon),
      singletonItem(S, 'aboutPage', 'About page', InfoOutlineIcon),
      S.documentTypeListItem('faq').title('FAQs'),
      singletonItem(S, 'deliveryReturns', 'Delivery & returns', PackageIcon),
      S.divider(),
      singletonItem(S, 'siteSettings', 'Site settings', CogIcon),
    ])
