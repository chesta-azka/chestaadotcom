import React from 'react';
import { Navigate, useLocation, useParams } from 'react-router-dom';
import { ComparisonPageTemplate } from '../components/templates/comparisonPageTemplate';
import {
  getComparisonPageBySlug,
  getComparisonPath,
} from '../data/comparisonPagesData';
import { parseLocalizedPath } from '../lib/i18n';
import NotFoundPage from './NotFoundPage';

export function ComparisonPage(): React.ReactElement {
  const { slug = '' } = useParams<{ slug: string }>();
  const location = useLocation();
  const { locale } = parseLocalizedPath(location.pathname);

  const page = getComparisonPageBySlug(slug, locale);
  if (!page) {
    return <NotFoundPage />;
  }

  const canonicalPath = getComparisonPath(page.slug, locale);
  if (location.pathname !== canonicalPath) {
    return <Navigate to={canonicalPath} replace />;
  }

  return <ComparisonPageTemplate page={page} />;
}

export default ComparisonPage;
