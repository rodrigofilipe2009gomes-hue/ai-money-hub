import { loadStripe } from "@stripe/stripe-js";

export const stripePromise = loadStripe(
  "pk_test_51Te04zCDGqoTabBHJLaPCYWuOXrbaiXlZ0G1y1yVyuz3xykDivrYfUa2JkTlUWxZnzYEVoJJ7TJ2U6H5IcxN7xPo00pPSKWlyz"
);