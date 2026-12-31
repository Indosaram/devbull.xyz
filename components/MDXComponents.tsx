import TOCInline from 'pliny/ui/TOCInline'
import Pre from 'pliny/ui/Pre'
import BlogNewsletterForm from 'pliny/ui/BlogNewsletterForm'
import type { MDXComponents } from 'mdx/types'
import { MdxBlockImage, MdxInlineImage } from './MdxImage'
import CustomLink from './Link'
import TableWrapper from './TableWrapper'
import LogxideSeriesNav from './LogxideSeriesNav'
import { Chart } from './charts/Chart'

export const components: MDXComponents = {
  Image: MdxBlockImage,
  img: MdxInlineImage,
  TOCInline,
  a: CustomLink,
  pre: Pre,
  table: TableWrapper,
  BlogNewsletterForm,
  LogxideSeriesNav,
  Chart,
}
