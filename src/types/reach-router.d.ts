declare module "@gatsbyjs/reach-router" {
  export function useLocation(): {
    pathname: string;
    search: string;
    hash: string;
    state?: unknown;
  };
}
