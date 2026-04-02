# Order Placement Regression Plan

## Objective

Validate the business-critical order placement journey in SauceDemo with a coded regression suite that covers happy path behavior, validation rules, negative access scenarios, order-state stability, and visual-user spot checks.

## In scope

- Login as an entry point to the order placement process
- Product selection from inventory and product details
- Cart review before checkout
- Checkout customer information validation
- Checkout overview and pricing integrity
- Order completion
- Logout and reset app state when they directly affect the same flow
- Negative user coverage for blocked access to the same flow
- Visual-user execution on the same flow

## Out of scope

- General site navigation outside the order process
- Footer and About page validation
- Responsive strategy and cross-browser matrix
- Performance and non-functional test strategy

## Regression suites

### Happy path

- `OPR-001` Place order with one item added from inventory
- `OPR-002` Place order with one item added from product details
- `OPR-003` Place multi-item order and validate pricing in overview

### Checkout validation

- `OPR-011` Missing first name blocks checkout
- `OPR-012` Missing last name blocks checkout
- `OPR-013` Missing postal code blocks checkout
- `OPR-015` Cancel from checkout step one returns to cart
- `OPR-021` Cancel from overview returns to inventory with cart preserved

### Negative users

- `OPR-022` Locked out user cannot enter the order flow
- `OPR-025` Invalid credentials cannot enter the order flow

### State management

- `OPR-009` Continue shopping preserves selected products
- `OPR-024` Logout during checkout ends the active order flow
- `OPR-026` Reset app state clears in-progress order data

### Visual user

- `OPR-031` Visual user can traverse the order placement flow while critical controls remain visible

## Design decisions

- The framework is code-based and does not rely on recording-only tools.
- Tests are grouped by business intent, not only by page name.
- Business flows are separated from page interactions and assertions for maintainability.
- Shared UI elements such as header and sidebar are modeled as reusable components.
