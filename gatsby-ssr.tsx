import { GatsbySSR } from 'gatsby';
import React from 'react';

// Helmet replaces the server-rendered script during hydration, running it twice.
export const onRenderBody: GatsbySSR['onRenderBody'] = ({
  setHeadComponents,
}) => {
  setHeadComponents([
    <script
      key="cloudflare-analytics"
      defer
      src="https://static.cloudflareinsights.com/beacon.min.js"
      data-cf-beacon='{"token":"82b6de855bf44322927edb4d9e4160b2"}'
    />,
  ]);
};
