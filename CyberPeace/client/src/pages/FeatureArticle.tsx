import { Link } from "wouter";

const FeatureArticle = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <header className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-4 text-primary" data-testid="article-title">The Hidden Impact of Cyberbullying</h1>
        <p className="text-xl text-muted-foreground" data-testid="article-subtitle">Understanding the real effects on young people's mental health</p>
      </header>

      <div className="bg-card rounded-xl p-8 shadow-lg mb-8">
        <img 
          src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&h=600" 
          alt="Person looking thoughtful with smartphone, representing digital wellness" 
          className="rounded-xl w-full h-64 object-cover mb-6"
          data-testid="article-hero-image"
        />
        
        <div className="prose prose-lg max-w-none">
          <p className="text-lg leading-relaxed mb-6" data-testid="article-paragraph-1">
            Cyberbullying has become more than just teasing online. It has branched out to things like identity theft, harrassment and, as the name implies, bullying. Kids in this day and age are more likely to be bullied online than in person. This is because they are more likely to be online and because they are more likely to be bullied online. This is because they are more likely to be online because of work or play. 
          </p>
          
          <p className="text-lg leading-relaxed mb-8" data-testid="article-paragraph-2">
            For young people, who are in their development and are very emotional, the impact can be harder on them. 
            The constant online life of our digital age means that hurtful messages, embarrassing posts, or exclusionary 
            behavior can reach victims at any time. This creates a persistent state of anxiety and stress 
            which can ruin them academically and socially. A way teens and kids can avoid this is by regularly stepping out of their phones and computers and taking a break from the screen and going outside.
          </p>

          <div className="bg-muted rounded-xl p-6 mb-8" data-testid="statistics-section">
            <h3 className="text-xl font-bold mb-4 text-destructive">
              <i className="fas fa-chart-line mr-2"></i>
              Key Statistics
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-card p-4 rounded-lg" data-testid="stat-box-1">
                <div className="text-2xl font-bold text-destructive mb-2" data-testid="stat-value-1">15%</div>
                <p className="text-sm text-muted-foreground" data-testid="stat-description-detailed-1">of students admitted to bullying others online in the past year</p>
                <cite className="text-xs text-muted-foreground">Source: Pew Research Center, 2022</cite>
              </div>
              <div className="bg-card p-4 rounded-lg" data-testid="stat-box-2">
                <div className="text-2xl font-bold text-destructive mb-2" data-testid="stat-value-2">2-9x</div>
                <p className="text-sm text-muted-foreground" data-testid="stat-description-detailed-2">higher risk of suicidal thoughts among cyberbullying victims</p>
                <cite className="text-xs text-muted-foreground">Source: Journal of Medical Internet Research, 2021</cite>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-gradient-to-r from-secondary to-primary rounded-xl p-6 text-center text-white">
        <h3 className="text-xl font-bold mb-2" data-testid="cta-heading">Ready to Learn More?</h3>
        <p className="mb-4 opacity-90" data-testid="cta-description">Explore our advice column and creative corner for practical tips and inspiring stories.</p>
        <div className="space-x-4">
          <Link href="/advice">
            <button className="bg-white/20 hover:bg-white/30 px-6 py-2 rounded-lg font-medium transition-colors" data-testid="button-get-advice">
              Get Advice
            </button>
          </Link>
          <Link href="/creative">
            <button className="bg-white/20 hover:bg-white/30 px-6 py-2 rounded-lg font-medium transition-colors" data-testid="button-creative-corner">
              Creative Corner
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FeatureArticle;
