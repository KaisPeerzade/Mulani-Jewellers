import { Link } from 'react-router-dom'
import { PageMeta } from '../components/PageMeta'

export function NotFoundPage() {
  return <><PageMeta title="Page Not Found" description="The requested page could not be found."/><section className="section container empty"><h1>Page not found</h1><Link to="/">Return home</Link></section></>
}
