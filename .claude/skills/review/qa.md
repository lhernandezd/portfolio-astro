# Bug hunting checklist

There is no automated test suite (`npm test` is a placeholder), so exercise
the site by hand.

- Every nav link, on desktop and in the mobile drawer. The drawer closes
  after navigating.
- The 404 page (`/404/`): nav links and the home link work.
- Console errors and failed network requests.
- Edge cases: resizing mid-animation, opening and closing the drawer
  quickly, very narrow and very wide viewports, reload with a saved theme.

Treat every claim, including your own, as unproven until you reproduce it.
Look for reasons it is wrong, overstated, or already handled elsewhere.
