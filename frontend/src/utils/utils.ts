
export const getPageFromPathname = (pathname: string): number => {
  if (!pathname) return 1;
  const segments = pathname.split("/").filter(Boolean);
  const lastSegment = segments[segments.length - 1];
  const pageNumber = Number(lastSegment);
  return Number.isNaN(pageNumber) ? 1 : pageNumber;
};
