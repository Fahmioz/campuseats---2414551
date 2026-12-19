# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1
- Tool(s): None
- What I asked for:
- What I kept, changed or rejected, and why:
- One thing the AI got wrong and how I fixed it:

## Week 2
- Tool(s): None
- What I asked for:
- What I kept, changed or rejected, and why:
- One thing the AI got wrong and how I fixed it:

## Week 3
- Tool(s): Claude Ai
- What I asked for: Help assisting with my Week 3 cart, checkout form, and personal feature. My matric number ends in 1, so the personal feature was filtering menu items by category.
- What I kept, changed or rejected, and why: I kept the category buttons, active-category highlight, and “All” reset. I also added working cart quantity and remove controls, derived totals, and controlled checkout fields with validation so orders only submit with valid details.
- One thing the AI got wrong and how I fixed it: The first category-filter version did not reset the selected category when switching vendors. I fixed this by giving the menu component a key based on the selected vendor ID.

## Week 4
- Tool(s): AI assistance
- What I asked for: Help assisting with custom hooks (useLocalStorage, useVendors, useCart), CartContext + CartProvider, Layout with Outlet, five pages with routes.
- What I kept, changed or rejected, and why: I kept the lab's folder structure (src/hooks, src/context, src/pages) and moved CartPage.jsx into pages/. I changed App.jsx to use BrowserRouter + Routes + CartProvider instead of local state, removed all prop-drilling from MenuList/Header/VendorCard, and added category filter buttons on VendorPage that update the URL search params. I rejected passing cart/count handlers as props and used useCart() everywhere instead.
- One thing the AI got wrong and how I fixed it: The first VendorPage filter used params.set() directly, which does not trigger navigation. I fixed it by destructuring setParams from useSearchParams() and calling setParams({ cat: ... }) on button click. Also fixed an ESLint rule about calling setState directly in an effect by wrapping the fetch in an async function inside useEffect.

## Week 5
- Tool(s): Gemini And Claude
- What I asked for: Help implementing Lab 5 Firebase setup and authentication, fix connection with firebase error, help adding forgot password feature
- What I kept, changed or rejected, and why: I kept the Firebase configuration, email/password authentication
- One thing the AI got wrong and how I fixed it: The first dependency edit duplicated the Firebase entry after npm added it automatically. I removed the duplicate and verified the lockfile, lint, and production build.

## Week 6
- Tool(s): Claude, ChatGPT, Gemini
- What I asked for: Help with Firebase and fixing bugs in my Firestore code.
- What I kept, changed or rejected, and why: I kept the fixes that helped my app work with Firestore.
- One thing the AI got wrong and how I fixed it: I fixed some bugs in the Firestore listeners and checked that the app still built.

## Week 7
- Tool(s): ChatGPT, Gemini, Deepseek, Copilot
- What I asked for: Help with profiles and roles, Firestore security rules, Firestore Setting, and the optional five-minute order-edit limit and sequential vendor status transitions.
- What I kept, changed or rejected, and why: I kept the profile, role-based routes, vendor workflow, order updates, menu management, and the stretch rules. The Rules Playground allowed `Preparing` to `Ready` and denied skipped and backward transitions. The Console denied creation of temporary test documents, so the five-minute allowed/expired cases remain unverified; the rules were not published.
- One thing the AI got wrong and how I fixed it: Wrong Explanation Of How to do firestore security, had to switch ai model to fix the problem

## Week 8
- Tool(s): AI coding assistant
- What I asked for: Help explaning firebase,code and week 8 lab
- What I kept, changed or rejected, and why: I kept the current CampusEats design, existing Firebase configuration, category filtering, and live shop. I added memoized menu rendering, stable cart callbacks and memoized context value, lazy-loaded Dashboard/Admin/Seed pages with Suspense, extracted checkout validation, extracted and tested category filtering, added Vitest and React Testing Library tests, added test/run/deploy scripts, and prepared Week 8 documentation. I did not make unrelated changes or run `npm audit fix`.
- One thing the AI got wrong and how I fixed it: The initial read-only check examined the old one-chunk build; rerunning `npm run build` after the Lab 8 edits showed separate `DashboardPage` and `AdminPage` chunks. An initial Firebase check reported expired CLI credentials; after completing `firebase login --reauth`, `npm run deploy` succeeded. The live rendered shop, category filter, deep links, lazy chunks, tests, lint, and build output were checked. Automated registration, login, order creation, `/orders`, cancellation, and console-error checks passed; temporary test data was removed, and login + ordering were also tested on mobile.

## Week 9
- Tool(s): AI coding assistant
- What I asked for: Help to do Week 9 lab for my app, make it installable and can open offline, and change the app icon.
- What I kept, changed or rejected, and why: I kept most of the steps from the lab sheet and checked the app again after it was done.
- One thing the AI got wrong and how I fixed it: The first icon design was not clear, so I changed it to a plate and spoon picture.