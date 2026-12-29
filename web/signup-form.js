// The part of the sign-up form that runs in the browser.
export function readForm(data) {
  return {
    name: data.get("name").trim(),
    email: data.get("email").trim(),
    birthDate: data.get("birthDate").trim(),
  };
}

export function messageFor(result) {
  if (result.errors) return Object.values(result.errors).join("\n");
  return "Thank you, you are signed up.";
}
