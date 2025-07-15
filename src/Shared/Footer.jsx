import { FaFacebookF, FaGithub, FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12 mt-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        
        {/* Branding & Description */}
        <div className="space-y-3">
          <h2 className="text-3xl font-extrabold tracking-wider text-green-400">CanvasBite</h2>
          <p className="text-gray-400 max-w-xs">
            Deliciously simple restaurant experiences, redefined. Bringing flavor and joy to your table.
          </p>
          <div className="flex space-x-4 mt-4">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="hover:text-green-500 transition-colors duration-300"
            >
              <FaFacebookF size={22} />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="hover:text-green-500 transition-colors duration-300"
            >
              <FaGithub size={24} />
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter / X"
              className="hover:text-green-500 transition-colors duration-300"
            >
              <FaXTwitter size={22} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-green-400">Quick Links</h3>
          <ul className="space-y-2 text-gray-300">
            <li>
              <a href="/" className="hover:text-green-500 transition-colors duration-300">
                Home
              </a>
            </li>
            <li>
              <a href="/foods" className="hover:text-green-500 transition-colors duration-300">
                All Foods
              </a>
            </li>
            <li>
              <a href="/gallery" className="hover:text-green-500 transition-colors duration-300">
                Gallery
              </a>
            </li>
            <li>
              <a href="/contact" className="hover:text-green-500 transition-colors duration-300">
                Contact Us
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-green-400">Contact Us</h3>
          <address className="not-italic text-gray-300 space-y-2">
            <p>123 Food Street, Flavor Town, USA</p>
            <p>Email: <a href="mailto:support@canvasbite.com" className="hover:text-green-500">support@canvasbite.com</a></p>
            <p>Phone: <a href="tel:+1234567890" className="hover:text-green-500">+1 (234) 567-890</a></p>
          </address>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-green-400">Subscribe to our Newsletter</h3>
          <p className="text-gray-300 mb-4">Get the latest updates and offers.</p>
          <form className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Your email"
              className="px-4 py-2 rounded-md text-gray-900 flex-grow"
              required
            />
            <button
              type="submit"
              className="bg-green-500 hover:bg-green-600 transition-colors text-white px-5 py-2 rounded-md font-semibold"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="mt-10 border-t border-gray-700 pt-6 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} CanvasBite. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
