CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE game_history (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  game_type TEXT NOT NULL,
  player1_id UUID REFERENCES profiles(id),
  player2_id UUID REFERENCES profiles(id),
  winner_id UUID REFERENCES profiles(id),
  duration_seconds INTEGER,
  played_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE elo_ratings (
  player_id UUID REFERENCES profiles(id),
  game_type TEXT,
  rating INTEGER DEFAULT 1000,
  PRIMARY KEY (player_id, game_type)
);
