// The portfolio lives under /portfolio. Every other screen belongs to the separate Publisher app.
export const isPortfolioPath = (pathname: string) => /^\/portfolio(\/|$)/.test(pathname);

/** Publisher's Terms of Service and Privacy Policy: the networks' reviewers read them, so they open in English. */
export const isLegalPath = (pathname: string) => /^\/(terms|privacy)\/?$/.test(pathname);
