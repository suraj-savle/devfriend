export default function Footer() {
  return (
    <footer className="bg-gray-100 py-6 text-center text-sm text-gray-600 mt-10">
      <p>
        © {new Date().getFullYear()} <span className="font-semibold">DevFriend</span>. Built with ❤️ by Suraj Savle. <br />
        Inspired by <a href="https://devinterview.io" className="text-indigo-600 hover:underline">Devinterview.io</a>,{" "}
        <a href="https://www.fullstack.cafe" className="text-indigo-600 hover:underline">FullStack.Cafe</a>, and{" "}
        <a href="https://30secondsofinterviews.org" className="text-indigo-600 hover:underline">30 Seconds of Interviews</a>.
      </p>
    </footer>
  );
}
