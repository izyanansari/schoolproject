import { Link } from "wouter";

const Home = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Hero Section */}
      <section className="gradient-bg rounded-2xl p-8 mb-8 text-center text-white">
        <h1 className="text-4xl md:text-6xl font-bold mb-4" data-testid="hero-title">Stay Safe, Stay Strong</h1>
        <p className="text-xl md:text-2xl mb-6 opacity-90" data-testid="hero-subtitle">Your guide to navigating the digital world safely</p>
        <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6 mb-6">
          <h3 className="text-lg font-semibold mb-3" data-testid="team-heading">Created by Team Digital Guardians</h3>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <span className="bg-white/20 px-3 py-1 rounded-full" data-testid="team-member-muhib">Muhib Muhammad</span>
            <span className="bg-white/20 px-3 py-1 rounded-full" data-testid="team-member-izyan">Izyan Ansari</span>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="grid md:grid-cols-2 gap-8 mb-8">
        <div className="bg-card rounded-xl p-6 shadow-lg hover-lift">
          <h2 className="text-2xl font-bold mb-4 text-primary" data-testid="intro-heading">Why This Matters</h2>
          <p className="text-muted-foreground leading-relaxed mb-4" data-testid="intro-paragraph-1">
            Cyberbullying is the bullying of people through the internet. It can happen anywhere, from your phone to your computer. Cyberbullying has evolved from simple teasing to crimes like identitiy theft and harrasment. Cyberbullying usually occurs to young children and teenagers, who regularly use the internet for work and play. In this website we will go through the effects of cyberbullying, some examples where it has happened and how we ca work together to stop it.
          </p>
        </div>
        <div className="space-y-4">
          <img 
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4EN8wn56BNfPrUtr0bXHFVNum7yBc8UcIOg&s" 
            alt="Young people collaborating safely with technology" 
            className="rounded-xl shadow-lg w-full h-48 object-cover"
            data-testid="intro-image-1"
          />
          <img 
            src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400" 
            alt="Diverse teenagers using technology positively" 
            className="rounded-xl shadow-lg w-full h-48 object-cover"
            data-testid="intro-image-2"
          />
        </div>
      </section>

      {/* Quick Stats */}
      <section className="grid md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl p-6 text-white text-center hover-lift" data-testid="stat-card-1">
          <i className="fas fa-exclamation-triangle text-3xl mb-3"></i>
          <h3 className="text-2xl font-bold" data-testid="stat-number-1">37%</h3>
          <p className="text-sm opacity-90" data-testid="stat-description-1">of young people bullied online</p>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-teal-500 rounded-xl p-6 text-white text-center hover-lift" data-testid="stat-card-2">
          <i className="fas fa-heart text-3xl mb-3"></i>
          <h3 className="text-2xl font-bold" data-testid="stat-number-2">Support</h3>
          <p className="text-sm opacity-90" data-testid="stat-description-2">makes all the difference</p>
        </div>
        <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-xl p-6 text-white text-center hover-lift" data-testid="stat-card-3">
          <i className="fas fa-users text-3xl mb-3"></i>
          <h3 className="text-2xl font-bold" data-testid="stat-number-3">Together</h3>
          <p className="text-sm opacity-90" data-testid="stat-description-3">we can stop cyberbullying</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
