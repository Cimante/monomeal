export default function createTemporalId(): number {
  return Date.now() + Math.floor(Math.random() * 1000);
}
