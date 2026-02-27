import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-base-200 text-base-content mt-20">
      <div className="container py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4">📦 BoxHub</h3>
            <p className="text-sm opacity-80">
              Discover your perfect subscription box and receive curated items monthly.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="link link-hover">
                  Home
                </Link>
              </li>
              <li>
                <a href="#about" className="link link-hover">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="link link-hover">
                  Services
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/privacy-policy" className="link link-hover">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-conditions" className="link link-hover">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#facebook" className="btn btn-ghost btn-sm">
                f
              </a>
              <a href="#twitter" className="btn btn-ghost btn-sm">
                𝕏
              </a>
              <a href="#instagram" className="btn btn-ghost btn-sm">
                📷
              </a>
            </div>
          </div>
        </div>

        <div className="divider"></div>
        
        <div className="text-center text-sm opacity-70">
          <p>&copy; 2024 BoxHub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
