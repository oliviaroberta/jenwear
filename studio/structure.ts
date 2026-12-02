import {CogIcon} from '@sanity/icons/Cog'
import {HomeIcon} from '@sanity/icons/Home'
import {type StructureResolver} from 'sanity/structure'

function singletonItem(
  S: Parameters<StructureResolver>[0],
  schemaType: 'siteSettings' | 'homePage',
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
      singletonItem(S, 'siteSettings', 'Site Settings', CogIcon),
      singletonItem(S, 'homePage', 'Homepage Content', HomeIcon),
      S.divider(),
      S.documentTypeListItem('product').title('Products'),
      S.documentTypeListItem('category').title('Categories'),
      S.documentTypeListItem('customerReview').title('Customer Reviews'),
      S.documentTypeListItem('galleryItem').title('Gallery Items'),
    ])
