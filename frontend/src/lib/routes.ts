// The portfolio lives under /portfolio. Every other screen belongs to the separate Publisher app.
export const isPortfolioPath = (pathname: string) => /^\/portfolio(\/|$)/.test(pathname);
