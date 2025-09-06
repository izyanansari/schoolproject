const Resources = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <header className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-4 text-primary" data-testid="resources-title">Resources & Support</h1>
        <p className="text-xl text-muted-foreground" data-testid="resources-subtitle">Tools, tips, and trusted support when you need it most</p>
      </header>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {/* Emergency Support */}
        <div className="bg-destructive rounded-xl p-6 text-destructive-foreground hover-lift" data-testid="emergency-support">
          <div className="text-center mb-4">
            <i className="fas fa-phone-alt text-3xl mb-3"></i>
            <h3 className="text-xl font-bold" data-testid="emergency-title">Emergency Support</h3>
          </div>
          <div className="space-y-3 text-sm">
            <div data-testid="lifeline-info">
              <strong>Lifeline (Australia):</strong><br/>
              <span className="text-lg" data-testid="lifeline-number">13 11 14</span><br/>
              24/7 crisis support
            </div>
            <div data-testid="kids-helpline-info">
              <strong>Kids Helpline:</strong><br/>
              <span className="text-lg" data-testid="kids-helpline-number">1800 55 1800</span><br/>
              For children and young people
            </div>
            <div data-testid="beyond-blue-info">
              <strong>Beyond Blue:</strong><br/>
              <span className="text-lg" data-testid="beyond-blue-number">1300 22 4636</span><br/>
              Mental health support
            </div>
          </div>
        </div>

        {/* Online Safety */}
        <div className="bg-primary rounded-xl p-6 text-primary-foreground hover-lift" data-testid="online-safety">
          <div className="text-center mb-4">
            <i className="fas fa-shield-alt text-3xl mb-3"></i>
            <h3 className="text-xl font-bold" data-testid="safety-title">Online Safety</h3>
          </div>
          <ul className="space-y-2 text-sm">
            <li data-testid="safety-item-1">• eSafety Commissioner (esafety.gov.au)</li>
            <li data-testid="safety-item-2">• Report cyberbullying incidents</li>
            <li data-testid="safety-item-3">• Privacy settings guides</li>
            <li data-testid="safety-item-4">• Digital citizenship resources</li>
            <li data-testid="safety-item-5">• Parent and educator guides</li>
          </ul>
          <button 
            className="w-full mt-4 bg-white/20 hover:bg-white/30 py-2 rounded-lg font-medium transition-colors"
            data-testid="button-visit-esafety"
          >
            Visit eSafety
          </button>
        </div>

        {/* School Support */}
        <div className="bg-secondary rounded-xl p-6 text-secondary-foreground hover-lift" data-testid="school-support">
          <div className="text-center mb-4">
            <i className="fas fa-school text-3xl mb-3"></i>
            <h3 className="text-xl font-bold" data-testid="school-title">School Support</h3>
          </div>
          <ul className="space-y-2 text-sm">
            <li data-testid="school-item-1">• School counselors</li>
            <li data-testid="school-item-2">• Year coordinators</li>
            <li data-testid="school-item-3">• Trusted teachers</li>
            <li data-testid="school-item-4">• Student welfare team</li>
            <li data-testid="school-item-5">• Peer support programs</li>
          </ul>
          <p className="text-xs mt-4 opacity-80" data-testid="school-note">
            Remember: Your school wants to help and has trained professionals ready to support you.
          </p>
        </div>
      </div>

      {/* Practical Tips Section */}
      <div className="bg-card rounded-xl p-8 shadow-lg mb-8" data-testid="practical-tips">
        <h2 className="text-2xl font-bold mb-6 text-center text-accent" data-testid="tips-title">
          <i className="fas fa-toolbox mr-2"></i>
          Practical Safety Tips
        </h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div data-testid="victim-tips">
            <h3 className="text-lg font-semibold mb-4 text-primary" data-testid="victim-tips-title">If You're Being Cyberbullied</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3" data-testid="victim-tip-1">
                <i className="fas fa-ban text-destructive mt-1"></i>
                <div>
                  <strong>Don't respond or retaliate</strong>
                  <p className="text-sm text-muted-foreground">This often makes the situation worse</p>
                </div>
              </div>
              <div className="flex items-start space-x-3" data-testid="victim-tip-2">
                <i className="fas fa-camera text-primary mt-1"></i>
                <div>
                  <strong>Save evidence</strong>
                  <p className="text-sm text-muted-foreground">Screenshot messages, posts, and comments</p>
                </div>
              </div>
              <div className="flex items-start space-x-3" data-testid="victim-tip-3">
                <i className="fas fa-user-slash text-accent mt-1"></i>
                <div>
                  <strong>Block and report</strong>
                  <p className="text-sm text-muted-foreground">Use platform reporting tools immediately</p>
                </div>
              </div>
              <div className="flex items-start space-x-3" data-testid="victim-tip-4">
                <i className="fas fa-comments text-secondary mt-1"></i>
                <div>
                  <strong>Tell someone you trust</strong>
                  <p className="text-sm text-muted-foreground">Don't handle this alone - get support</p>
                </div>
              </div>
            </div>
          </div>
          
          <div data-testid="bystander-tips">
            <h3 className="text-lg font-semibold mb-4 text-primary" data-testid="bystander-tips-title">If You See Cyberbullying</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3" data-testid="bystander-tip-1">
                <i className="fas fa-heart text-destructive mt-1"></i>
                <div>
                  <strong>Support the target</strong>
                  <p className="text-sm text-muted-foreground">Reach out privately to offer help</p>
                </div>
              </div>
              <div className="flex items-start space-x-3" data-testid="bystander-tip-2">
                <i className="fas fa-flag text-primary mt-1"></i>
                <div>
                  <strong>Report the behavior</strong>
                  <p className="text-sm text-muted-foreground">Help by reporting harmful content</p>
                </div>
              </div>
              <div className="flex items-start space-x-3" data-testid="bystander-tip-3">
                <i className="fas fa-comments text-accent mt-1"></i>
                <div>
                  <strong>Redirect the conversation</strong>
                  <p className="text-sm text-muted-foreground">Change the subject to something positive</p>
                </div>
              </div>
              <div className="flex items-start space-x-3" data-testid="bystander-tip-4">
                <i className="fas fa-user-friends text-secondary mt-1"></i>
                <div>
                  <strong>Get help from adults</strong>
                  <p className="text-sm text-muted-foreground">Alert teachers or parents if serious</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Platform-Specific Guides */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-card rounded-xl p-6 shadow-lg text-center hover-lift" data-testid="platform-instagram">
          <i className="fab fa-instagram text-3xl text-pink-500 mb-3"></i>
          <h3 className="font-semibold mb-2" data-testid="instagram-title">Instagram</h3>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li data-testid="instagram-tip-1">• Restrict accounts</li>
            <li data-testid="instagram-tip-2">• Hide story from users</li>
            <li data-testid="instagram-tip-3">• Turn off comments</li>
            <li data-testid="instagram-tip-4">• Report harassment</li>
          </ul>
        </div>
        <div className="bg-card rounded-xl p-6 shadow-lg text-center hover-lift" data-testid="platform-tiktok">
          <i className="fab fa-tiktok text-3xl text-gray-800 mb-3"></i>
          <h3 className="font-semibold mb-2" data-testid="tiktok-title">TikTok</h3>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li data-testid="tiktok-tip-1">• Filter comments</li>
            <li data-testid="tiktok-tip-2">• Block users</li>
            <li data-testid="tiktok-tip-3">• Report videos</li>
            <li data-testid="tiktok-tip-4">• Limit who can duet</li>
          </ul>
        </div>
        <div className="bg-card rounded-xl p-6 shadow-lg text-center hover-lift" data-testid="platform-snapchat">
          <i className="fab fa-snapchat-ghost text-3xl text-yellow-500 mb-3"></i>
          <h3 className="font-semibold mb-2" data-testid="snapchat-title">Snapchat</h3>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li data-testid="snapchat-tip-1">• Block and report</li>
            <li data-testid="snapchat-tip-2">• Ghost mode location</li>
            <li data-testid="snapchat-tip-3">• Who can contact me</li>
            <li data-testid="snapchat-tip-4">• Screenshot notifications</li>
          </ul>
        </div>
        <div className="bg-card rounded-xl p-6 shadow-lg text-center hover-lift" data-testid="platform-discord">
          <i className="fab fa-discord text-3xl text-indigo-500 mb-3"></i>
          <h3 className="font-semibold mb-2" data-testid="discord-title">Discord</h3>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li data-testid="discord-tip-1">• Server moderation</li>
            <li data-testid="discord-tip-2">• Block DMs</li>
            <li data-testid="discord-tip-3">• Report users</li>
            <li data-testid="discord-tip-4">• Privacy settings</li>
          </ul>
        </div>
      </div>

      {/* Self-Care Resources */}
      <div className="bg-gradient-to-br from-green-400 to-blue-500 rounded-xl p-8 text-white mb-8" data-testid="selfcare-section">
        <h2 className="text-2xl font-bold mb-6 text-center" data-testid="selfcare-title">
          <i className="fas fa-spa mr-2"></i>
          Digital Wellbeing & Self-Care
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white/20 rounded-lg p-4" data-testid="selfcare-tip-1">
            <i className="fas fa-clock text-2xl mb-3"></i>
            <h4 className="font-semibold mb-2" data-testid="selfcare-1-title">Take Breaks</h4>
            <p className="text-sm opacity-90" data-testid="selfcare-1-description">Regular social media breaks help maintain perspective and mental health</p>
          </div>
          <div className="bg-white/20 rounded-lg p-4" data-testid="selfcare-tip-2">
            <i className="fas fa-users text-2xl mb-3"></i>
            <h4 className="font-semibold mb-2" data-testid="selfcare-2-title">Real Connections</h4>
            <p className="text-sm opacity-90" data-testid="selfcare-2-description">Prioritize face-to-face time with friends and family</p>
          </div>
          <div className="bg-white/20 rounded-lg p-4" data-testid="selfcare-tip-3">
            <i className="fas fa-moon text-2xl mb-3"></i>
            <h4 className="font-semibold mb-2" data-testid="selfcare-3-title">Sleep Hygiene</h4>
            <p className="text-sm opacity-90" data-testid="selfcare-3-description">Keep devices out of the bedroom for better sleep quality</p>
          </div>
        </div>
      </div>

      {/* Additional Resources */}
      <div className="bg-card rounded-xl p-8 shadow-lg" data-testid="additional-resources">
        <h2 className="text-2xl font-bold mb-6 text-center text-primary" data-testid="additional-title">Additional Resources</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div data-testid="helpful-websites">
            <h3 className="text-lg font-semibold mb-4 text-secondary" data-testid="websites-title">Helpful Websites</h3>
            <ul className="space-y-2 text-sm">
              <li data-testid="website-reachout">• <strong>ReachOut:</strong> reachout.com - Mental health resources for young people</li>
              <li data-testid="website-headspace">• <strong>Headspace:</strong> headspace.org.au - Youth mental health support</li>
              <li data-testid="website-acma">• <strong>ACMA:</strong> acma.gov.au - Internet safety information</li>
              <li data-testid="website-safer-internet">• <strong>Safer Internet Day:</strong> saferinternetday.org - Annual awareness campaign</li>
              <li data-testid="website-thinkuknow">• <strong>ThinkUKnow:</strong> thinkuknow.co.uk - Online safety education</li>
            </ul>
          </div>
          <div data-testid="wellbeing-apps">
            <h3 className="text-lg font-semibold mb-4 text-secondary" data-testid="apps-title">Apps for Wellbeing</h3>
            <ul className="space-y-2 text-sm">
              <li data-testid="app-calm">• <strong>Calm:</strong> Meditation and sleep stories</li>
              <li data-testid="app-headspace">• <strong>Headspace:</strong> Mindfulness and meditation</li>
              <li data-testid="app-forest">• <strong>Forest:</strong> Focus and productivity app</li>
              <li data-testid="app-breathe">• <strong>Breathe:</strong> Breathing exercises for anxiety</li>
              <li data-testid="app-mood-meter">• <strong>Mood Meter:</strong> Emotional intelligence tools</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Resources;
