import { Link } from 'react-router-dom'
import { Dumbbell, Target, TrendingUp, Clock } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="gradient-hero min-h-screen flex items-center justify-center p-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="animate-slide-up">
            <h1 className="text-5xl md:text-7xl font-heading font-bold text-white mb-6">
              Home Workout
              <br />
              <span className="text-gradient bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-pink-400">
                No Equipment Needed
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
              Transform your body with science-backed bodyweight exercises. 
              Track progress, build muscle, and achieve your fitness goals—all from home.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/dashboard" className="btn-primary text-lg px-8 py-4">
              Get Started
            </Link>
            <a href="#features" className="btn-secondary text-lg px-8 py-4">
              Learn More
            </a>
          </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-heading font-bold text-center mb-16 text-gray-900 dark:text-white">
            Why Home Workout?
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Feature 1 */}
            <div className="card text-center hover:scale-105 transition-transform">
              <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <Dumbbell className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-heading font-semibold mb-2">No Equipment</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Every exercise uses just your bodyweight. No gym membership required.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="card text-center hover:scale-105 transition-transform">
              <div className="w-16 h-16 bg-accent-100 dark:bg-accent-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-accent-600" />
              </div>
              <h3 className="text-xl font-heading font-semibold mb-2">Targeted Programs</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Abs, Chest, Arms, Legs, Shoulders—choose your focus area.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="card text-center hover:scale-105 transition-transform">
              <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-heading font-semibold mb-2">Track Progress</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Calendar streaks, weight logs, and performance analytics.
              </p>
            </div>

             {/* Feature 4 */}
            <div className="card text-center hover:scale-105 transition-transform">
              <div className="w-16 h-16 bg-pink-100 dark:bg-pink-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-pink-600" />
              </div>
              <h3 className="text-xl font-heading font-semibold mb-2">3-Level System</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Beginner, Intermediate, Advanced—progress at your pace.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="gradient-accent py-20">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-heading font-bold text-white mb-6">
            Ready to Transform Your Body?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join thousands who are building strength without a gym.
          </p>
          <Link to="/signup" className="btn-primary bg-white text-accent-600 hover:bg-gray-100 text-lg px-10 py-4 inline-block">
            Get Started—It's Free
          </Link>
        </div>
      </div>
    </div>
  )
}
