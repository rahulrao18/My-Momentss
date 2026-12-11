export default function Footer() {
  return (
    <footer className="border-t border-line bg-black/45 px-5 py-10 text-center">
      <p>
        Thank you for visiting{' '}
        <span className="inline-block animate-beat text-[#ff4d6d]">&#10084;</span>
      </p>
      <small className="text-muted">© {new Date().getFullYear()} Rahul Rao</small>
    </footer>
  )
}
