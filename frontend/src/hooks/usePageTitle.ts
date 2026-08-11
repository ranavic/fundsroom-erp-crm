import { useEffect } from 'react';

export const usePageTitle = (title: string) => {
  useEffect(() => {
    document.title = `${title} — FundsRoom ERP`;
    return () => { document.title = 'FundsRoom ERP'; };
  }, [title]);
};
