export default function getFormattedDate(dateString: string, options: Intl.DateTimeFormatOptions = { dateStyle: "short" }) {
  return new Intl.DateTimeFormat("de-DE", options).format(new Date(dateString));
}
