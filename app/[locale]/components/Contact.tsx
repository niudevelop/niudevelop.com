import { useTranslations } from "next-intl";

export default function Contact() {
  const t = useTranslations("Main");
  return (
    <section id="contact" className="p-6 my-12 scroll-mt-20">
      <h2 className="text-4xl font-bold text-center sm:text-5xl mb-6 text-slate-900 dark:text-white">{t("contact")}</h2>
      <form action="" className="max-w-4xl mx-auto text-2xl sm:text-3xl flex flex-col items-left gap-4">
        <label htmlFor="subject" className="text-xl text-slate-900 dark:text-white">
          Subject
        </label>
        <input
          type="text"
          id="subject"
          name="subject"
          minLength={3}
          maxLength={50}
          required
          placeholder="Your Subject"
          className="w-full rounded-xl text-black text-2xl sm:text-3xl p-3 border border-solid border-slate-900 dark:border-none"
        />
        <label htmlFor="message" className="text-xl text-slate-900 dark:text-white">
          Message
        </label>
        <textarea
          id="message"
          placeholder="Your Message"
          required
          className="w-full rounded-xl text-black text-2xl sm:text-3xl p-3 border border-solid border-slate-900 dark:border-none"
          cols={30}
          rows={10}></textarea>
        <button className="bg-teal-700 hover:bg-teal-600 active:bg-teal-500 text-center text-white p-3 rounded-xl shadow-xl w-48 border border-solid border-slate-900 dark:border-none">
          Submit
        </button>
      </form>
    </section>
  );
}
