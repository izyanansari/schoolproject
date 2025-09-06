const PersonalReflection = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <header className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-4 text-primary" data-testid="reflection-title">Personal Reflection</h1>
        <p className="text-xl text-muted-foreground" data-testid="reflection-subtitle">Learning and growing together</p>
      </header>

      <div className="grid md:grid-cols-2 gap-8 mb-8">
        {/* Reflection Content */}
        <div className="space-y-6">
          <div className="bg-card rounded-xl p-6 shadow-lg" data-testid="what-learned-section">
            <h2 className="text-xl font-bold mb-4 text-secondary" data-testid="learned-heading">
              <i className="fas fa-lightbulb mr-2"></i>
              What We Learned
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4" data-testid="learned-paragraph-1">
              Through researching and creating this website, we've gained a much deeper understanding of how serious 
              cyberbullying really is. We used to think it was just "mean comments," but then both of us learned that it can include 
              identity theft, social exclusion, and targeted harassment campaigns that can last for months.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4" data-testid="learned-paragraph-2">
              The statistics really shocked us - especially learning that cyberbullying victims are 2-9 times more 
              likely to have suicidal thoughts. It made the team realize that what might seem like "just joking around" 
              online can have devastating real-world consequences.
            </p>
            <p className="text-muted-foreground leading-relaxed" data-testid="learned-paragraph-3">
              We both also learned that bystanders have incredible power to stop cyberbullying. Just one person speaking 
              up or offering support can completely change the dynamic of a harmful situation.
            </p>
          </div>

          <div className="bg-card rounded-xl p-6 shadow-lg" data-testid="habit-change-section">
            <h2 className="text-xl font-bold mb-4 text-accent" data-testid="habit-heading">
              <i className="fas fa-sync-alt mr-2"></i>
              Digital Habit I'd Change
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4" data-testid="habit-paragraph-1">
              <strong>Izyan had stated</strong> if I'm being honest, I sometimes scroll through social media and see posts that are clearly meant to 
              embarrass or make fun of someone, and I just keep scrolling. I don't engage with them, but I don't 
              speak up either. I don't know what to do, and i feel conflicted and guilty.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4" data-testid="habit-paragraph-2">
              <strong>What Muhib suggested:</strong> Instead of being a silent , you want to actively 
              support people who are being targeted. This could mean commenting something positive, reaching out 
              privately to offer support, or simply using your voice to redirect conversations toward kindness.
            </p>
            <div className="bg-muted rounded-lg p-4" data-testid="action-plan">
              <h4 className="font-semibold mb-2 text-primary" data-testid="action-plan-title">YOUR Must Action Plan:</h4>
              <ul className="space-y-1 text-sm">
                <li data-testid="action-1">• Comment positive things when you see someone being targeted</li>
                <li data-testid="action-2">• Share content that promotes digital kindness</li>
                <li data-testid="action-3">• Check in privately with people who seem to be struggling online</li>
                <li data-testid="action-4">• Use our platform to spread awareness about cyberbullying</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Benefits and Visual Elements */}
        <div className="space-y-6">
          <img 
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=500" 
            alt="Serene landscape representing mental peace and digital wellness" 
            className="rounded-xl shadow-lg w-full h-48 object-cover"
            data-testid="wellness-image"
          />
          
          <div className="bg-card rounded-xl p-6 shadow-lg" data-testid="benefits-section">
            <h2 className="text-xl font-bold mb-4 text-destructive" data-testid="benefits-heading">
              <i className="fas fa-heart mr-2"></i>
              Benefits for Wellbeing
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4" data-testid="benefits-intro">
              Changing my digital habits will benefit my mental health and overall wellbeing in several ways:
            </p>
            <div className="space-y-4">
              <div className="flex items-start space-x-3" data-testid="benefit-1">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mt-1">
                  <i className="fas fa-check text-white text-xs"></i>
                </div>
                <div>
                  <h4 className="font-semibold" data-testid="benefit-1-title">Reduced Guilt and Regret</h4>
                  <p className="text-sm text-muted-foreground" data-testid="benefit-1-description">
                    I'll feel better knowing I'm actively helping others instead of staying silent
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3" data-testid="benefit-2">
                <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center mt-1">
                  <i className="fas fa-check text-white text-xs"></i>
                </div>
                <div>
                  <h4 className="font-semibold" data-testid="benefit-2-title">Stronger Relationships</h4>
                  <p className="text-sm text-muted-foreground" data-testid="benefit-2-description">
                    Supporting others online will deepen my friendships and build trust
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3" data-testid="benefit-3">
                <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center mt-1">
                  <i className="fas fa-check text-white text-xs"></i>
                </div>
                <div>
                  <h4 className="font-semibold" data-testid="benefit-3-title">Positive Digital Environment</h4>
                  <p className="text-sm text-muted-foreground" data-testid="benefit-3-description">
                    Contributing to kindness online will make my social media feeds more positive
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3" data-testid="benefit-4">
                <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center mt-1">
                  <i className="fas fa-check text-white text-xs"></i>
                </div>
                <div>
                  <h4 className="font-semibold" data-testid="benefit-4-title">Personal Growth</h4>
                  <p className="text-sm text-muted-foreground" data-testid="benefit-4-description">
                    Standing up for others will build my confidence and character
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-secondary to-primary rounded-xl p-6 text-white text-center" data-testid="commitment-section">
            <h3 className="text-lg font-bold mb-2" data-testid="commitment-title">Join Me in This Commitment</h3>
            <p className="text-sm opacity-90 mb-4" data-testid="commitment-description">
              Let's work together to make the digital world a kinder, safer place for everyone.
            </p>
            <button 
              className="bg-white/20 hover:bg-white/30 px-6 py-2 rounded-lg font-medium transition-colors text-sm"
              data-testid="button-share-commitment"
            >
              Share Your Commitment
            </button>
          </div>
        </div>
      </div>

      {/* Team Reflections */}
      <div className="bg-card rounded-xl p-8 shadow-lg" data-testid="team-reflections">
        <h2 className="text-2xl font-bold mb-6 text-center text-primary" data-testid="team-reflections-title">Team Reflections</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-muted rounded-lg p-4" data-testid="team-reflection-muhib">
            <h4 className="font-semibold mb-2 text-secondary" data-testid="muhib-name">Muhib Muhammad</h4>
            <p className="text-sm text-muted-foreground" data-testid="muhib-reflection">
              Ive learned that digital wellbeing is about balancing how much time we spend online so it doesn’t affect our health. Too much screen time can mess with sleep, focus, and even our mood, so it’s something to watch out for.

              One habit I want to change is using my phone before bed. I usually scroll way too long at night, and then I can’t fall asleep properly. If I cut back, I’d probably sleep better, feel less tired in the morning, and be able to focus more at school.
            </p>
          </div>
          <div className="bg-muted rounded-lg p-4" data-testid="team-reflection-izyan">
            <h4 className="font-semibold mb-2 text-secondary" data-testid="izyan-name">Izyan Ansari</h4>
            <p className="text-sm text-muted-foreground" data-testid="izyan-reflection">
              One thing I learnt about Digital Wellbeing is the hidden effects it can hold and how it can harm one. A digital habit I would like to change is the way I scroll through social media. I would like to be more aware of what I am seeing and how it can affect others. This change can benfit me by making me more acive physically and mentally.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonalReflection;
