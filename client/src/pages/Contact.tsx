import ContactHero from "../components/contact/ContactHero";
import FAQ from "../components/contact/FAQ";
import BlogPosts from "../components/contact/BlogPosts";

export default function Contact() {
  return (
    <main className="flex-1 flex flex-col">
      <ContactHero />
      <div className="border-t border-white/5" />
      <FAQ />
      <div className="border-t border-white/5" />
      <BlogPosts />
    </main>
  );
}
