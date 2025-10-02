import React, { useState } from 'react';
import { Activity, Dumbbell, TrendingUp, Calendar, Clock, Flame } from 'lucide-react';

const TrainerApp = () => {
  const [currentView, setCurrentView] = useState('dashboard');
  
  const stats = {
    totalWorkouts: 24,
    weekStreak: 5,
    totalMinutes: 720,
    caloriesBurned: 3240
  };

  const todaysSessions = [
    {
      id: 1,
      clientName: 'Sarah Mitchell',
      time: '09:00 AM',
      duration: 60,
      workoutType: 'Strength Training',
      status: 'upcoming'
    },
    {
      id: 2,
      clientName: 'Marcus Johnson',
      time: '10:30 AM',
      duration: 45,
      workoutType: 'HIIT Cardio',
      status: 'upcoming'
    },
    {
      id: 3,
      clientName: 'Emma Rodriguez',
      time: '12:00 PM',
      duration: 60,
      workoutType: 'Core & Flexibility',
      status: 'upcoming'
    },
    {
      id: 4,
      clientName: 'David Chen',
      time: '02:00 PM',
      duration: 45,
      workoutType: 'Upper Body',
      status: 'upcoming'
    },
    {
      id: 5,
      clientName: 'Lisa Anderson',
      time: '03:30 PM',
      duration: 60,
      workoutType: 'Full Body Circuit',
      status: 'upcoming'
    }
  ];

  const workouts = [
    {
      id: 1,
      name: 'Upper Body Strength',
      type: 'Strength',
      duration: 45,
      calories: 280,
      exercises: ['Push-ups', 'Pull-ups', 'Dumbbell Press', 'Rows']
    },
    {
      id: 2,
      name: 'HIIT Cardio',
      type: 'Cardio',
      duration: 30,
      calories: 350,
      exercises: ['Burpees', 'Mountain Climbers', 'Jump Squats', 'High Knees']
    },
    {
      id: 3,
      name: 'Leg Day',
      type: 'Strength',
      duration: 50,
      calories: 310,
      exercises: ['Squats', 'Lunges', 'Deadlifts', 'Leg Press']
    },
    {
      id: 4,
      name: 'Core & Abs',
      type: 'Core',
      duration: 25,
      calories: 180,
      exercises: ['Planks', 'Russian Twists', 'Leg Raises', 'Bicycle Crunches']
    },
    {
      id: 5,
      name: 'Full Body Circuit',
      type: 'Circuit',
      duration: 40,
      calories: 400,
      exercises: ['Kettlebell Swings', 'Box Jumps', 'Battle Ropes', 'Slam Balls']
    },
    {
      id: 6,
      name: 'Active Recovery',
      type: 'Recovery',
      duration: 35,
      calories: 120,
      exercises: ['Yoga Flow', 'Foam Rolling', 'Stretching', 'Light Cardio']
    }
  ];

  const Dashboard = () => (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-light text-white mb-2 tracking-wide">DASHBOARD</h1>
        <p className="text-gray-400 font-light">Performance metrics</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-zinc-900 border border-zinc-800 p-6 hover:border-zinc-700 transition-colors">
          <div className="flex items-center justify-between mb-3">
            <Dumbbell className="w-5 h-5 text-zinc-600" />
          </div>
          <div className="text-3xl font-light text-white mb-1">{stats.totalWorkouts}</div>
          <div className="text-zinc-500 text-xs tracking-wider uppercase">Total Workouts</div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 p-6 hover:border-zinc-700 transition-colors">
          <div className="flex items-center justify-between mb-3">
            <Flame className="w-5 h-5 text-zinc-600" />
          </div>
          <div className="text-3xl font-light text-white mb-1">{stats.weekStreak}</div>
          <div className="text-zinc-500 text-xs tracking-wider uppercase">Week Streak</div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 p-6 hover:border-zinc-700 transition-colors">
          <div className="flex items-center justify-between mb-3">
            <Clock className="w-5 h-5 text-zinc-600" />
          </div>
          <div className="text-3xl font-light text-white mb-1">{stats.totalMinutes}</div>
          <div className="text-zinc-500 text-xs tracking-wider uppercase">Minutes Trained</div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 p-6 hover:border-zinc-700 transition-colors">
          <div className="flex items-center justify-between mb-3">
            <TrendingUp className="w-5 h-5 text-zinc-600" />
          </div>
          <div className="text-3xl font-light text-white mb-1">{stats.caloriesBurned}</div>
          <div className="text-zinc-500 text-xs tracking-wider uppercase">Calories Burned</div>
        </div>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-light text-white tracking-wide uppercase">Today's Schedule</h2>
          <div className="text-sm text-zinc-500 font-light">{todaysSessions.length} Sessions</div>
        </div>
        <div className="space-y-3">
          {todaysSessions.map((session) => (
            <div key={session.id} className="flex items-center justify-between p-5 border border-zinc-800 hover:border-zinc-700 transition-colors group">
              <div className="flex items-center gap-5 flex-1">
                <div className="text-right min-w-[80px]">
                  <div className="text-white font-light">{session.time}</div>
                  <div className="text-xs text-zinc-600">{session.duration} min</div>
                </div>
                <div className="w-px h-12 bg-zinc-800"></div>
                <div className="flex-1">
                  <div className="font-light text-white tracking-wide">{session.clientName}</div>
                  <div className="text-sm text-zinc-500 uppercase tracking-wider mt-1">{session.workoutType}</div>
                </div>
              </div>
              <button className="px-6 py-2 bg-zinc-800 text-zinc-400 hover:bg-white hover:text-black transition-all text-xs tracking-wider uppercase font-light">
                Start
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 p-8">
        <h2 className="text-xl font-light text-white mb-6 tracking-wide uppercase">Recent Activity</h2>
        <div className="space-y-4">
          {workouts.slice(0, 3).map((workout) => (
            <div key={workout.id} className="flex items-center justify-between p-5 border border-zinc-800 hover:border-zinc-700 transition-colors">
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 bg-zinc-800 flex items-center justify-center">
                  <Activity className="w-5 h-5 text-zinc-400" />
                </div>
                <div>
                  <div className="font-light text-white tracking-wide">{workout.name}</div>
                  <div className="text-sm text-zinc-500 uppercase tracking-wider mt-1">{workout.type}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-light text-white">{workout.duration} min</div>
                <div className="text-sm text-zinc-500">{workout.calories} cal</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const Workouts = () => (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-light text-white mb-2 tracking-wide">WORKOUTS</h1>
        <p className="text-gray-400 font-light">Select your training program</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {workouts.map((workout) => (
          <div key={workout.id} className="bg-zinc-900 border border-zinc-800 overflow-hidden hover:border-zinc-700 transition-colors group">
            <div className="p-8">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="text-2xl font-light text-white mb-2 tracking-wide">{workout.name}</div>
                  <div className="text-zinc-500 text-xs tracking-wider uppercase">{workout.type}</div>
                </div>
                <Dumbbell className="w-6 h-6 text-zinc-700 group-hover:text-zinc-600 transition-colors" />
              </div>
              
              <div className="flex gap-6 mb-6 pb-6 border-b border-zinc-800">
                <div className="flex items-center gap-2 text-zinc-400">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm font-light">{workout.duration} min</span>
                </div>
                <div className="flex items-center gap-2 text-zinc-400">
                  <Flame className="w-4 h-4" />
                  <span className="text-sm font-light">{workout.calories} cal</span>
                </div>
              </div>
              
              <div className="space-y-3 mb-6">
                <div className="text-xs font-light text-zinc-500 tracking-wider uppercase">Exercises</div>
                <div className="space-y-2">
                  {workout.exercises.map((exercise, idx) => (
                    <div key={idx} className="text-sm text-zinc-400 font-light flex items-center gap-2">
                      <div className="w-1 h-1 bg-zinc-700"></div>
                      {exercise}
                    </div>
                  ))}
                </div>
              </div>
              
              <button className="w-full bg-white text-black font-light py-3 hover:bg-zinc-200 transition-colors tracking-wider uppercase text-sm">
                Begin Session
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-black">
      <nav className="bg-zinc-950 border-b border-zinc-900 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white flex items-center justify-center">
                <Activity className="w-5 h-5 text-black" />
              </div>
              <span className="text-xl font-light tracking-[0.2em] text-white uppercase">
                TrainerTech
              </span>
            </div>
            <div className="flex gap-1">
              <button
                onClick={() => setCurrentView('dashboard')}
                className={`px-8 py-2 font-light transition-all tracking-wider uppercase text-sm ${
                  currentView === 'dashboard'
                    ? 'bg-white text-black'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Dashboard
              </button>
              <button
                onClick={() => setCurrentView('workouts')}
                className={`px-8 py-2 font-light transition-all tracking-wider uppercase text-sm ${
                  currentView === 'workouts'
                    ? 'bg-white text-black'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Workouts
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-8 py-12">
        {currentView === 'dashboard' ? <Dashboard /> : <Workouts />}
      </main>
    </div>
  );
};

export default TrainerApp;