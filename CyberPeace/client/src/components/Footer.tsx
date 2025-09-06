import { Link } from "wouter";

const Footer = () => {
  return (
    <footer className="bg-card mt-16 py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <i className="fas fa-shield-alt text-primary-foreground"></i>
              </div>
              <h3 className="text-lg font-bold text-primary">Digital Guardians</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Created by Year 9 students committed to making the digital world safer and kinder for everyone.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/" className="hover:text-primary transition-colors" data-testid="footer-home">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/article" className="hover:text-primary transition-colors" data-testid="footer-article">
                  Feature Article
                </Link>
              </li>
              <li>
                <Link href="/advice" className="hover:text-primary transition-colors" data-testid="footer-advice">
                  Advice Column
                </Link>
              </li>
              <li>
                <Link href="/creative" className="hover:text-primary transition-colors" data-testid="footer-creative">
                  Creative Corner
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-3">Support</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/resources" className="hover:text-primary transition-colors" data-testid="footer-resources">
                  Resources
                </Link>
              </li>
              <li>
                <Link href="/reflection" className="hover:text-primary transition-colors" data-testid="footer-reflection">
                  Personal Reflection
                </Link>
              </li>
              <li>
                <a href="https://www.esafety.gov.au" className="hover:text-primary transition-colors" data-testid="footer-esafety">
                  eSafety Commissioner
                </a>
              </li>
              <li>
                <a href="https://www.lifeline.org.au" className="hover:text-primary transition-colors" data-testid="footer-lifeline">
                  Lifeline: 13 11 14
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-3">Emergency</h4>
            <div className="space-y-2 text-sm">
              <div className="text-destructive font-medium">If you're in crisis:</div>
              <div className="text-muted-foreground">Lifeline: 13 11 14</div>
              <div className="text-muted-foreground">Kids Helpline: 1800 55 1800</div>
              <div className="text-muted-foreground">Emergency: 000</div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 Digital Guardians Team. Created for educational purposes. Remember: You're not alone, and help is always available.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
