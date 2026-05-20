
CREATE DATABASE IF NOT EXISTS stumpmic_db;
USE stumpmic_db;

-- 0. Sports Table
CREATE TABLE IF NOT EXISTS sports (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) NOT NULL UNIQUE,
    icon_url VARCHAR(255),
    is_active BOOLEAN DEFAULT TRUE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 1. Users Table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(255) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('Admin', 'Editor', 'Author') DEFAULT 'Author',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 2. Teams Table
CREATE TABLE IF NOT EXISTS teams (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    short_name VARCHAR(10) NOT NULL,
    logo_url VARCHAR(255),
    is_national BOOLEAN DEFAULT TRUE,
    country_id INT,
    sport_id INT,
    CONSTRAINT fk_team_sport FOREIGN KEY (sport_id) REFERENCES sports(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 3. Players Table
CREATE TABLE IF NOT EXISTS players (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    country_id INT,
    dob DATE,
    batting_style VARCHAR(255),
    bowling_style VARCHAR(255),
    role VARCHAR(255),
    photo_url VARCHAR(255),
    team_id INT,
    sport_id INT,
    CONSTRAINT fk_player_team FOREIGN KEY (team_id) REFERENCES teams(id) ON DELETE SET NULL,
    CONSTRAINT fk_player_sport FOREIGN KEY (sport_id) REFERENCES sports(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 4. Matches Table
CREATE TABLE IF NOT EXISTS matches (
    id INT AUTO_INCREMENT PRIMARY KEY,
    external_id VARCHAR(255) UNIQUE,
    tournament_id INT,
    team1_id INT,
    team2_id INT,
    match_date DATETIME NOT NULL,
    venue VARCHAR(255),
    format VARCHAR(50), -- More generic than ENUM
    result VARCHAR(255),
    status ENUM('Upcoming', 'Live', 'Completed', 'Abandoned') DEFAULT 'Upcoming',
    sport_id INT,
    CONSTRAINT fk_match_team1 FOREIGN KEY (team1_id) REFERENCES teams(id) ON DELETE SET NULL,
    CONSTRAINT fk_match_team2 FOREIGN KEY (team2_id) REFERENCES teams(id) ON DELETE SET NULL,
    CONSTRAINT fk_match_sport FOREIGN KEY (sport_id) REFERENCES sports(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 5. Live Matches Table
CREATE TABLE IF NOT EXISTS live_matches (
    id INT AUTO_INCREMENT PRIMARY KEY,
    match_id INT UNIQUE,
    current_score VARCHAR(50),
    overs VARCHAR(10),
    wickets INT DEFAULT 0,
    batsman1 VARCHAR(100),
    batsman2 VARCHAR(100),
    bowler VARCHAR(100),
    last_balls VARCHAR(255),
    last_updated DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_live_match FOREIGN KEY (match_id) REFERENCES matches(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 6. Rankings Table
CREATE TABLE IF NOT EXISTS rankings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    player_id INT,
    team_id INT,
    format ENUM('Test', 'ODI', 'T20') NOT NULL,
    type ENUM('Batting', 'Bowling', 'All-rounder', 'Team') NOT NULL,
    rating INT DEFAULT 0,
    `rank` INT NOT NULL,
    date DATE NOT NULL,
    sport_id INT,
    CONSTRAINT fk_ranking_player FOREIGN KEY (player_id) REFERENCES players(id) ON DELETE CASCADE,
    CONSTRAINT fk_ranking_team FOREIGN KEY (team_id) REFERENCES teams(id) ON DELETE CASCADE,
    CONSTRAINT fk_ranking_sport FOREIGN KEY (sport_id) REFERENCES sports(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 7. Match Statistics Table
CREATE TABLE IF NOT EXISTS match_stats (
    id INT AUTO_INCREMENT PRIMARY KEY,
    match_id INT,
    player_id INT,
    runs INT DEFAULT 0,
    balls_faced INT DEFAULT 0,
    wickets INT DEFAULT 0,
    overs_bowled DECIMAL(4, 1) DEFAULT 0.0,
    catches INT DEFAULT 0,
    strike_rate DECIMAL(6, 2) DEFAULT 0.00,
    economy DECIMAL(6, 2) DEFAULT 0.00,
    stats_json JSON, -- Flexible sport-specific stats
    CONSTRAINT fk_stat_match FOREIGN KEY (match_id) REFERENCES matches(id) ON DELETE CASCADE,
    CONSTRAINT fk_stat_player FOREIGN KEY (player_id) REFERENCES players(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 8. Awards Table
CREATE TABLE IF NOT EXISTS awards (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    year INT NOT NULL,
    winner_id INT,
    category VARCHAR(100) NOT NULL,
    description TEXT,
    photo_url VARCHAR(255)
) ENGINE=InnoDB;

-- 9. News Table
CREATE TABLE IF NOT EXISTS news (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL UNIQUE,
    content TEXT NOT NULL,
    author_id INT,
    category ENUM('News', 'Interviews', 'Analysis', 'Videos') NOT NULL,
    status ENUM('Draft', 'Published') DEFAULT 'Draft',
    image_url VARCHAR(255),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    sport_id INT,
    CONSTRAINT fk_news_author FOREIGN KEY (author_id) REFERENCES users(id) ON DELETE SET NULL,
    CONSTRAINT fk_news_sport FOREIGN KEY (sport_id) REFERENCES sports(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Initial Data
INSERT INTO sports (name, slug) VALUES ('Cricket', 'cricket');
INSERT INTO sports (name, slug) VALUES ('Football', 'football');
