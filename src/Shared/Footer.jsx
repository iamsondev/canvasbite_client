import { FaFacebookF, FaGithub, FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-10 mt-16">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        {/* Branding */}
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-bold tracking-wider">CanvasBite</h2>
          <p className="text-sm mt-2 text-gray-400">
            Deliciously simple restaurant experiences, redefined.
          </p>
        </div>

        {/* Navigation or Description */}
        <div className="text-center hidden md:block">
          <p className="text-gray-400">
            © {new Date().getFullYear()} CanvasBite. All rights reserved.
          </p>
        </div>

        {/* Social Icons */}
        <div className="flex justify-center md:justify-end space-x-6">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-orange-500 transition duration-300"
            aria-label="Facebook"
          >
            <FaFacebookF size={20} />
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-orange-500 transition duration-300"
            aria-label="GitHub"
          >
            <FaGithub size={22} />
          </a>
          <a
            href="https://x.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-orange-500 transition duration-300"
            aria-label="Twitter / X"
          >
            <FaXTwitter size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
