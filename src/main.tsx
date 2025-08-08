import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from "react-router-dom";
import './index.css'
import { TonConnectUIProvider } from '@tonconnect/ui-react';
import { QueryClientProvider } from '@tanstack/react-query';
import queryClient from './lib/react-query';
import './lib/i18n';

import router from './router/router';
import { config } from './config';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient} >
        <TonConnectUIProvider manifestUrl={config.FRONTEND_URL + '/tonconnect-manifest.json'}>
          <RouterProvider router={router} />
        </TonConnectUIProvider>
    </QueryClientProvider>
  </StrictMode>,
)
