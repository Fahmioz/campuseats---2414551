// A pure function: same input, same output, no React.
export function validateCheckout(values) {
  const errors = {}

  if (values.name.trim().length < 3) {
    errors.name = 'Enter your name (at least 3 characters).'
  }
  if (!values.mahallah) {
    errors.mahallah = 'Choose a Mahallah.'
  }
  if (!values.pickupTime) {
    errors.pickupTime = 'Choose a pickup time between 07:00 and 22:00.'
  } else if (values.pickupTime < '07:00' || values.pickupTime > '22:00') {
    errors.pickupTime = 'Choose a pickup time between 07:00 and 22:00.'
  }

  return errors
}
