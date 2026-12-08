# Week 1 reflection
1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?
Imperative (plain JS) is giving step-by-step DOM instructions manually. Declarative (React) is just describing what you want on screen and letting React handle updating the DOM.

2. Why must a component name start with a capital letter?
So React knows it’s a custom component. Lowercase tags (<div>, <button>) are read as standard HTML elements.

3. What does a fragment <>...</> do, and why not just use a <div>?
Fragments group elements without adding extra HTML tags to the actual page. Using a <div> instead can mess up CSS layouts.

4. Name one benefit of splitting the UI into small components.
Reusability. The same component can be used in multiple places without rewriting code, and it makes finding bugs way easier.

# Week 6 reflection

1. Explain, step by step, what happens from the moment you click Place order until the new order appears on your Orders page.
When I click Place order, CheckoutForm validates the name, Mahallah, and pickup time before calling CartPage's handlePlaceOrder. The handler calls placeOrders with the signed-in user, cart, and checkout details. placeOrders groups cart lines by vendor, creates one order document per vendor in a Firestore batch, and commits the batch with serverTimestamp and status Received. CartPage clears the local cart and navigates to OrdersPage. OrdersPage's useMyOrders listener receives the new document through onSnapshot and renders it without calling setOrders because Firestore is the source of truth.

2. Why is orders a top-level collection, and why does each order copy vendorName and each item's name and price instead of storing only IDs?
The orders collection is top-level because orders belong to users and need to be queried directly by studentUid. A top-level collection also keeps order history independent from a vendor document that may change later. Copying vendorName and item details preserves the receipt as it was placed, even if a vendor renames an item or changes its price. The IDs remain useful for reference, while the copied values make the order immediately readable.

3. Your personal feature: which Firestore path and fields hold its data, and which line of your code reads it?
My personal feature is category filtering, so the category value is stored in each menu document at `vendors/{vendorId}/menu/{itemId}` under the `category` field. The live filtered query is created in `src/services/vendors.js` with `query(menuRef, where('category', '==', category))`. When “All” is selected, the query uses the full menu collection instead.

# Week 7 reflection

1. Copy one rule from `firestore.rules` and explain it line by line: who is allowed, and which condition stops everyone else.

```text
match /menu/{itemId} {
  allow read: if true;
  allow write: if isAdmin()
    || (signedIn() && vendorOwner(vendorId) == request.auth.uid);
}
```

The `match` line applies this rule to each menu item inside a vendor's menu subcollection. `allow read: if true` means anyone can browse menu items. The first write option allows an admin to manage menu items. The other write option requires a signed-in user whose Firebase UID matches the vendor's `ownerUid`. A student or another non-owner fails both write checks, so they cannot change a menu item's price or category.

2. For users, vendors, menu and orders: who can read and who can write each one, according to your rules?

Users: A user can read their own profile, and admins can read any profile. A signed-in user can create their own profile, but only with the student role. Only admins can change roles or delete user profiles.

Vendors: Approved vendor docs can be read, and the shop's owner or an admin can also read them. Only admins can create or delete vendor docs. The owner can update their own vendor info, as long as they don't change the ownerUid or approval status.

Menu: Anyone can read menu items (if true). Only an admin or that specific vendor's owner can write to them.

Orders: A student can read their own orders, the vendor owner can read orders for their shop, and admins can read them. A signed-in user can create an order for themselves if the initial status is Received and the vendor owner matches. For updates, vendors can only update the status, while students can only update the pickup time while the order is still Received. Students can only delete their own order while the status is Received.

3. Why is hiding the vendor buttons in React not enough to stop a student changing a menu price? What actually stops it?

Hiding buttons in React just hides them on the screen so it doesn't actually lock down the database. Someone could open browser dev tools, inspect the code or network/SDK calls, or send requests straight to Firestore and still try to update a document.

What actually stops them is Firestore's server-side security rules. Every time a write hits Firestore, it checks the rule on the backend. Since the menu write rule only passes for an admin or the vendor whose UID matches vendorOwner(vendorId), a student's write request gets rejected even if they bypass the UI.

# Week 8

1. Tests
The checkout test verifies that a complete order passes, every missing field is reported, names shorter than three trimmed characters are rejected, pickup times outside 07:00–22:00 are rejected, and both boundary times are accepted; it would catch a required field being skipped or invalid pickup time reaching an order. The menu-card test checks the item name, two-decimal `RM` price, `Add to cart` payload, and disabled `Sold out` state, which would catch rendering errors or a click sending the wrong item. The protected-route test checks that a guest is sent to login while a signed-in user can see `/orders`, which would catch accidentally exposing or hiding protected pages. The category test checks one selected category, `All`, an unknown category, and preservation of the original list, which would catch incorrect filtering or accidental mutation. The rendering test verifies that two initial card renders are followed by zero additional `MenuItemCard` renders after a cart update while cart count changes from 0 to 1. `npm run test:run` currently reports five test files and fifteen tests passing, in addition to the separate lint and production-build checks.

2. Deployment
The Week 8 checks `npm run test:run`, `npm run lint`, `npm run build`, and `npm run deploy` were run; testing and lint passed, `npm run build` produces separate lazy `DashboardPage`, `AdminPage`, and `SeedPage` chunks, and `npm run deploy` completed Hosting and Firestore rules release. `npm run deploy` runs `npm run build && firebase deploy`, uploading `dist`, Hosting rewrites, and Firestore rules. Hosting serves `dist`, and `"**"` rewrites to `/index.html`, so `/orders`, `/vendor/:id`, and other deep links can load directly. The live URL is https://campuseats-2414551.web.app, which shows my own 404 Kafe shop. One problem hit was expired Firebase CLI credentials; Firebase requested `firebase login --reauth`. The fix was to reauthenticate and run `npm run deploy`; an automated test verified registration, login, adding an item, checkout, order display on `/orders`, cancellation, deep links, and no console errors. Temporary test data was removed, and login + ordering were also tested on mobile.

3. One thing I would change
I would verify Firebase CLI authentication, test credentials, screenshots, and a redeployable tag earlier in Lab 8 rather than treating an already-existing live URL or `firebase-done` tag as proof that current work is online. That would reduce the risk of finishing correct code while deployment remains blocked. I would also require a real production build with no console errors and test every saved screenshot before creating the final tag. Keeping pure feature logic separate from Firebase would make regressions easier to find. Nothing would be pushed to Git until the user explicitly asks.

