export function calculateRpn(likelihood, severity) {
  return Number(likelihood || 0) * Number(severity || 0);
}
