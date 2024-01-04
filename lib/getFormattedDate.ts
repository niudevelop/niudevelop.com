export default function getFormattedDate(dateString: string, options: Intl.DateTimeFormatOptions = { dateStyle: "short" }, locale: string = "de-DE") {
  if (isNaN(Date.parse(dateString))) {
    console.error("Invalid date string:", dateString);
    return ""; // or some default value
  }
  // if (locale == "en") {
  //   locale = "en-US";
  // }
  // console.log(locale);
  return new Intl.DateTimeFormat(locale, options).format(new Date(dateString));
}
