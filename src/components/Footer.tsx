export default function Footer() {
  return (
    <footer className="bg-[#fcfcfc] border-t border-gray-200 py-4">
      <div className="container mx-auto px-1">
        <p className="text-center text-black text-sm">
          {new Date().getFullYear()} &copy; All rights reserved. Made with ❤️ by <a href="" className="text-black text-black hover:text-[#08d3a6] transition-colors">João Pedro</a>
        </p>
      </div>
    </footer>
  );
}