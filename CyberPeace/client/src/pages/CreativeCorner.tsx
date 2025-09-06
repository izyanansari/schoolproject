const CreativeCorner = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <header className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-4 text-primary" data-testid="creative-title">Creative Corner</h1>
        <p className="text-xl text-muted-foreground" data-testid="creative-subtitle">Stories, art, and creativity for positive change</p>
      </header>

      {/* Featured Comic Strip */}
      <div className="bg-card rounded-xl p-8 shadow-lg mb-8" data-testid="comic-section">
        <h2 className="text-2xl font-bold mb-6 text-center" data-testid="comic-title">
          <i className="fas fa-palette mr-2 text-accent"></i>
          "The Bystander's Choice" - A Digital Story
        </h2>
        
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {/* Panel 1 */}
          <div className="bg-muted rounded-lg p-6 text-center" data-testid="comic-panel-1">
            <div className="bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg h-32 mb-4 flex items-center justify-center text-white">
              <i className="fas fa-mobile-alt text-4xl"></i>
            </div>
            <h3 className="font-bold mb-2" data-testid="panel-1-title">Where it began:</h3>
            <p className="text-sm text-muted-foreground" data-testid="panel-1-description">
              Jamie sees mean and directed comments about their classmate Alex in the group chat. Everyone seems to be ignoring it... 
              but Jamie feels uncomfortable about it. He is conflicted whether he should stick up for him or join in so he is not alone.
            </p>
          </div>
          
          {/* Panel 2 */}
          <div className="bg-muted rounded-lg p-6 text-center" data-testid="comic-panel-2">
            <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg h-32 mb-4 flex items-center justify-center text-white">
              <i className="fas fa-user-friends text-4xl"></i>
            </div>
            <h3 className="font-bold mb-2" data-testid="panel-2-title">The decision:</h3>
            <p className="text-sm text-muted-foreground" data-testid="panel-2-description">
              Jamie remembers how it felt to be left out when he first joined the school, and decides to speak up: 'Hey, this isn't cool. Alex is actually really nice.'
            </p>
          </div>
          
          {/* Panel 3 */}
          <div className="bg-muted rounded-lg p-6 text-center" data-testid="comic-panel-3">
            <div className="bg-gradient-to-br from-green-400 to-teal-500 rounded-lg h-32 mb-4 flex items-center justify-center text-white">
              <i className="fas fa-heart text-4xl"></i>
            </div>
            <h3 className="font-bold mb-2" data-testid="panel-3-title">The result:</h3>
            <p className="text-sm text-muted-foreground" data-testid="panel-3-description">
              Other friends join in defending Alex. The group members realise what they did and apologize to Alex for their bullying, and to make up for it was to plan a surprise party. One voice made all the difference.
            </p>
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-secondary to-primary rounded-lg p-6 text-white text-center" data-testid="comic-message">
          <h4 className="text-lg font-bold mb-2" data-testid="comic-message-title">The Message</h4>
          <p className="opacity-90" data-testid="comic-message-text">
            "Sometimes all it takes is one person to choose kindness. When we stand up for others, 
            we create a ripple effect that can change the entire conversation."
            -Izyan A., Year 9
          </p>
        </div>
      </div>

      {/* Instagram-Style Posts */}
      <div className="grid md:grid-cols-2 gap-8 mb-8">
        <div className="bg-card rounded-xl p-6 shadow-lg" data-testid="instagram-section">
          <h3 className="text-xl font-bold mb-4" data-testid="instagram-title">
            <i className="fab fa-instagram mr-2 text-pink-500"></i>
            Positive Vibes Campaign
          </h3>
          
          <div className="space-y-4">
            {/* Post 1 */}
            <div className="border rounded-lg p-4" data-testid="instagram-post-1">
              <div className="flex items-center mb-3">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center mr-3">
                  <i className="fas fa-user text-primary-foreground text-sm"></i>
                </div>
                <div>
                  <p className="font-semibold text-sm" data-testid="post-1-username">@DigitalGuardians</p>
                  <p className="text-xs text-muted-foreground" data-testid="post-1-time">2 hours ago</p>
                </div>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1529070538774-1843cb3265df?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300" 
                alt="Happy diverse group of teenagers working together on a project" 
                className="w-full h-40 object-cover rounded mb-3"
                data-testid="post-1-image"
              />
              <p className="text-sm mb-2" data-testid="post-1-caption">
                Daily Reminder: Your words have power! Use them to lift others up and rise, not ruin them down. 
                #SpreadKindness #DigitalWellbeing
              </p>
              <div className="flex items-center text-sm text-muted-foreground">
                <i className="fas fa-heart mr-1 text-red-500"></i>
                <span className="mr-4" data-testid="post-1-likes">247 likes</span>
                <i className="fas fa-comment mr-1"></i>
                <span data-testid="post-1-comments">32 comments</span>
              </div>
            </div>
            
            {/* Post 2 */}
            <div className="border rounded-lg p-4" data-testid="instagram-post-2">
              <div className="flex items-center mb-3">
                <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center mr-3">
                  <i className="fas fa-user text-secondary-foreground text-sm"></i>
                </div>
                <div>
                  <p className="font-semibold text-sm" data-testid="post-2-username">@DigitalGuardians</p>
                  <p className="text-xs text-muted-foreground" data-testid="post-2-time">9 day ago</p>
                </div>
              </div>
              <div className="bg-gradient-to-r from-purple-400 to-pink-400 rounded p-6 text-white text-center mb-3">
                <h4 className="font-bold mb-2" data-testid="post-2-quote-title">Think Before You Post</h4>
                <p className="text-sm" data-testid="post-2-quote">Would you say this to their face? If not, don't type it. That's all that u need.</p>
              </div>
              <p className="text-sm mb-2" data-testid="post-2-caption">
                Sometimes we forget there's a real person behind every profile. Be mindful, make the internet a safer place for all.
                #ThinkFirst #OnlineKindness #RespectOnline
              </p>
              <div className="flex items-center text-sm text-muted-foreground">
                <i className="fas fa-heart mr-1 text-red-500"></i>
                <span className="mr-4" data-testid="post-2-likes">67K likes</span>
                <i className="fas fa-comment mr-1"></i>
                <span data-testid="post-2-comments">690 comments</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* User-Generated Content */}
        <div className="bg-card rounded-xl p-6 shadow-lg" data-testid="community-section">
          <h3 className="text-xl font-bold mb-4" data-testid="community-title">
            <i className="fas fa-users mr-2 text-accent"></i>
            Short Stories
          </h3>
          
          <div className="space-y-6">
            <div className="bg-muted rounded-lg p-4" data-testid="story-1">
              <h4 className="font-semibold mb-2 text-secondary" data-testid="story-1-author">Anonymous Year 9 Student</h4>
              <p className="text-sm text-muted-foreground mb-3" data-testid="story-1-text">
                I used to screenshot and share funny (but mean) posts from classmates. Then someone did it to me, 
                and I realized how much it hurt. I felt depressed for a week, and ended up with lots of anxiety. Now I try to think twice before sharing anything that might 
                embarrass someone else.
              </p>
              <div className="flex items-center text-xs text-muted-foreground">
                <i className="fas fa-quote-left mr-1"></i>
                <span>Real story</span>
              </div>
            </div>
            
            <div className="bg-muted rounded-lg p-4" data-testid="story-2">
              <h4 className="font-semibold mb-2 text-secondary" data-testid="story-2-author">Izyan A., Year 9</h4>
              <p className="text-sm text-muted-foreground mb-3" data-testid="story-2-text">
                When my friend was getting harassed online, I started commenting positive things on all her posts. It amde her feel much better, and she started to feel more confident.
                Other friends joined in, and eventually the mean comments stopped. It felt good to be part of the solution!
              </p>
              <div className="flex items-center text-xs text-muted-foreground">
                <i className="fas fa-heart mr-1 text-red-500"></i>
                <span>Community hero story</span>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-green-400 to-blue-500 rounded-lg p-4 text-white" data-testid="story-submission">
              <h4 className="font-bold mb-2" data-testid="submission-title">Share Your Story</h4>
              <p className="text-sm opacity-90 mb-3" data-testid="submission-description">
                Have a positive experience standing up to cyberbullying? We'd love to feature your story!
              </p>
              <button 
                className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded text-sm font-medium transition-colors"
                data-testid="button-submit-story"
              >
                Submit Your Story
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Creative Challenge */}
      <div className="bg-gradient-to-br from-accent to-primary rounded-xl p-8 text-white text-center" data-testid="creative-challenge">
        <h3 className="text-2xl font-bold mb-4" data-testid="challenge-title">Monthly Creative Challenge</h3>
        <p className="text-lg mb-6 opacity-90" data-testid="challenge-theme">
          This month's theme: "One Small Act of Digital Kindness"
        </p>
        <div className="grid md:grid-cols-3 gap-6 mb-6">
          <div className="bg-white/20 rounded-lg p-4" data-testid="challenge-option-1">
            <i className="fas fa-camera text-2xl mb-2"></i>
            <h4 className="font-semibold mb-1" data-testid="option-1-title">Photo Story</h4>
            <p className="text-sm opacity-80" data-testid="option-1-description">Capture a moment of digital kindness</p>
          </div>
          <div className="bg-white/20 rounded-lg p-4" data-testid="challenge-option-2">
            <i className="fas fa-pen text-2xl mb-2"></i>
            <h4 className="font-semibold mb-1" data-testid="option-2-title">Write a Post</h4>
            <p className="text-sm opacity-80" data-testid="option-2-description">Create an uplifting social media message</p>
          </div>
          <div className="bg-white/20 rounded-lg p-4" data-testid="challenge-option-3">
            <i className="fas fa-video text-2xl mb-2"></i>
            <h4 className="font-semibold mb-1" data-testid="option-3-title">Make a Video</h4>
            <p className="text-sm opacity-80" data-testid="option-3-description">Film a kindness tip or positive message</p>
          </div>
        </div>
        <button 
          className="bg-white/20 hover:bg-white/30 px-6 py-3 rounded-lg font-medium transition-colors"
          data-testid="button-join-challenge"
        >
          Join the Challenge
        </button>
      </div>
    </div>
  );
};

export default CreativeCorner;
