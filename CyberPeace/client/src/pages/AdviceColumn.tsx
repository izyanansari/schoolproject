const AdviceColumn = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <header className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-4 text-primary" data-testid="advice-title">Ask the Digital Guardians</h1>
        <p className="text-xl text-muted-foreground" data-testid="advice-subtitle">Real questions, practical solutions, supportive community</p>
      </header>

      <div className="space-y-8">
        {/* Question 1 */}
        <div className="bg-card rounded-xl p-8 shadow-lg" data-testid="question-1">
          <div className="flex items-start space-x-4 mb-6">
            <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
              <i className="fas fa-question text-accent-foreground"></i>
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-lg mb-2" data-testid="question-1-title">Feeling Overwhelmed by Group Chats</h3>
              <p className="text-muted-foreground italic" data-testid="question-1-text">
                "I'm in several group chats where people sometimes make mean jokes about others. 
                I don't want to join in, but I'm afraid if I speak up or leave, they'll turn on me next. 
                What should I do?" - Muhib, Year 9
              </p>
            </div>
          </div>
          
          <div className="bg-muted rounded-xl p-6" data-testid="answer-1">
            <h4 className="font-semibold mb-3 text-secondary">
              <i className="fas fa-lightbulb mr-2"></i>
              Our Advice:
            </h4>
            <p className="mb-4">
              You not wanting to join in makes you a good person! Here are some strategies:
            </p>
            <ul className="space-y-2 mb-4">
              <li className="flex items-start space-x-2">
                <i className="fas fa-check text-secondary mt-1"></i>
                <span><strong>Change the subject:</strong> When mean comments start, redirect with "Hey, did anyone see that new movie?" or share something positive. This helps by blocking the initial problem and trying to make sure the subject changes</span>
              </li>
              <li className="flex items-start space-x-2">
                <i className="fas fa-check text-secondary mt-1"></i>
                <span><strong>Private support:</strong> Reach out privately to the person being targeted to show you care. Tell them that it isn't cool what they are doing, and ask if they could stop.</span>
              </li>
              <li className="flex items-start space-x-2">
                <i className="fas fa-check text-secondary mt-1"></i>
                <span><strong>Mute when needed:</strong> You can temporarily mute conversations without leaving the group entirely.</span>
              </li>
              <li className="flex items-start space-x-2">
                <i className="fas fa-check text-secondary mt-1"></i>
                <span><strong>Talk to a trusted adult:</strong> If the comments keep coming, don't hesitate to get help from a teacher or counselor.</span>
              </li>
            </ul>
            <p className="text-sm text-muted-foreground">
              Remember: Real friends won't turn on you for being kind to others. Standing up for what's right, even in small ways, makes a difference.
            </p>
          </div>
        </div>

        {/* Question 2 */}
        <div className="bg-card rounded-xl p-8 shadow-lg" data-testid="question-2">
          <div className="flex items-start space-x-4 mb-6">
            <div className="w-12 h-12 bg-destructive rounded-full flex items-center justify-center">
              <i className="fas fa-question text-destructive-foreground"></i>
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-lg mb-2" data-testid="question-2-title">Someone's Sharing My Private Messages</h3>
              <p className="text-muted-foreground italic" data-testid="question-2-text">
                "I trusted my friend with personal stuff in private messages, and now I found out they've been 
                sharing screenshots with other people. I feel so betrayed and embarrassed. How do I handle this?" 
                - WoRrIeD oUt
              </p>
            </div>
          </div>
          
          <div className="bg-muted rounded-xl p-6" data-testid="answer-2">
            <h4 className="font-semibold mb-3 text-secondary">
              <i className="fas fa-lightbulb mr-2"></i>
              Our Advice:
            </h4>
            <p className="mb-4">
              This is a serious violation of your privacy and trust, and is not cool at all. Here's what to do:
            </p>
            <ul className="space-y-2 mb-4">
              <li className="flex items-start space-x-2">
                <i className="fas fa-check text-secondary mt-1"></i>
                <span><strong>Document everything:</strong> Take screenshots of any evidence before confronting anyone. This means that when you are going to confront, you hold evidence before they delete the content.</span>
              </li>
              <li className="flex items-start space-x-2">
                <i className="fas fa-check text-secondary mt-1"></i>
                <span><strong>Report:</strong> If it continues, report to school authorities or platform moderators.</span>
              </li>
              <li className="flex items-start space-x-2">
                <i className="fas fa-check text-secondary mt-1"></i>
                <span><strong>Protect future communications:</strong> Be more careful what you share to other pople. This helps make sure you don't give the private information to untrusted people.</span>
              </li>
            </ul>
            <p className="text-sm text-muted-foreground">
              Your feelings of betrayal are completely valid, but don't escelate on your own; you could end up making it worse. Consider talking to a counselor or trusted adult about how this experience has affected you, instead.
            </p>
          </div>
        </div>

        {/* Question 3 */}
        <div className="bg-card rounded-xl p-8 shadow-lg" data-testid="question-3">
          <div className="flex items-start space-x-4 mb-6">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
              <i className="fas fa-question text-primary-foreground"></i>
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-lg mb-2" data-testid="question-3-title">My Friend Is Being Cyberbullied</h3>
              <p className="text-muted-foreground italic" data-testid="question-3-text">
                "My best friend is getting really nasty comments on their social media posts, and I can see it's 
                really affecting them. They seem depressed and don't want to talk about it. How can I help without 
                making things worse?" - CaringFriend
              </p>
            </div>
          </div>
          
          <div className="bg-muted rounded-xl p-6" data-testid="answer-3">
            <h4 className="font-semibold mb-3 text-secondary">
              <i className="fas fa-lightbulb mr-2"></i>
              Our Advice:
            </h4>
            <p className="mb-4">
              Being a supportive friend in this situation is incredibly important do they don't feel alone in such a crucial moment. Here's how you can help:
            </p>
            <ul className="space-y-2 mb-4">
              <li className="flex items-start space-x-2">
                <i className="fas fa-check text-secondary mt-1"></i>
                <span><strong>Be present:</strong> Let them know you're there for them without forcing them to talk about the bullying specifically.</span>
              </li>
              <li className="flex items-start space-x-2">
                <i className="fas fa-check text-secondary mt-1"></i>
                <span><strong>Offer practical help:</strong> Help them report and block the bullies, or offer to help them take a break from social media.</span>
              </li>
              <li className="flex items-start space-x-2">
                <i className="fas fa-check text-secondary mt-1"></i>
                <span><strong>Include them in positive activities:</strong> Invite them to offline activities that boost their confidence and mood.</span>
              </li>
              <li className="flex items-start space-x-2">
                <i className="fas fa-check text-secondary mt-1"></i>
                <span><strong>Know when to get help:</strong> If you're concerned about their safety or mental health, encourage them to talk to a trusted adult or offer to go with them.</span>
              </li>
            </ul>
            <p className="text-sm text-muted-foreground">
              Sometimes just knowing someone cares can make all the difference, making hem know that they aren't alone. Don't underestimate the power of your friendship and support, as thats all someone needs o feel even a tiny bit better.
            </p>
          </div>
        </div>
      </div>

      {/* Submit Question Section */}
      <div className="bg-gradient-to-r from-accent to-primary rounded-xl p-6 text-center text-white mt-8" data-testid="submit-question-section">
        <h3 className="text-xl font-bold mb-2" data-testid="submit-heading">Have a Question?</h3>
        <p className="mb-4 opacity-90" data-testid="submit-description">Our team is here to help with any digital safety concerns you might have.</p>
        <button 
          className="bg-white/20 hover:bg-white/30 px-6 py-2 rounded-lg font-medium transition-colors"
          data-testid="button-ask-question"
        >
          Ask Your Question
        </button>
      </div>
    </div>
  );
};

export default AdviceColumn;
