export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-stone-200 dark:border-forest-700/50 py-10 px-6 md:px-12 bg-white dark:bg-forest-900/30">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="font-serif text-2xl font-bold text-forest-600 dark:text-gold-300">
          RC.
        </div>
        <p className="text-sm text-neutral-400 dark:text-cream-200/30 text-center">
          © {currentYear} Ruchika Chaudhary. All rights reserved.
        </p>
        <p className="text-xs text-neutral-300 dark:text-cream-200/20 italic font-serif">
          "Every child is a story waiting to be told."
        </p>
      </div>
    </footer>
  )
}
