import { useEffect } from 'react';

const DEFAULT_TITLE = 'البساطة | AL BASATA — في البساطة جمال، وفي الوعي حياة';
const DEFAULT_DESC =
  'البساطة | AL BASATA - مساحة للتأمل، الوعي، فهم الذات، واكتشاف المعنى الحقيقي للحياة.';

export function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title ? `${title} | البساطة` : DEFAULT_TITLE;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description || DEFAULT_DESC);
    }
  }, [title, description]);
}
